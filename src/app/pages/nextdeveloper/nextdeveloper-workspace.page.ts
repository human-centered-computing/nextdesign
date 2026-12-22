import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { NgTemplateOutlet } from '@angular/common';
import { HttpClient, HttpContext, HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, ElementRef, HostListener, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom, timeout } from 'rxjs';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { ROADMAP_ANALYSIS_URL, verifiedRoadmapReferences, type RoadmapAnalysisReference } from '../nextroadmap/roadmap-analysis-references.component';
import { ModuleIconComponent } from '../../nextdesign/layout/module-icon.component';
import { moduleDesignCopy } from '../../nextdesign/layout/module-design-copy';
import { NextShieldSyntheticComponent } from '../nextshield/nextshield-synthetic.component';
import { NEXTAPI_CATALOG } from '../nextapi/nextapi.catalog';
import { searchKey } from '../../nextdesign/services/search-normalization';
import { PROVIDER_CATALOG, SUPPORT_GUIDES, PROJECTS_API, studioRows, type StudioRow } from './studio-tools';
import { I18nService } from '../../nextdesign/services/i18n.service';

const STAGE_IDS = ['REQUEST','ANALYSIS','DESIGN','DEVELOPMENT','TEST','HUMAN_REVIEW','RELEASE'] as const;
type StageId = typeof STAGE_IDS[number];
const STAGE_ROUTES = ['talep','analiz','tasarim','gelistirme','test','insan-onayi','yayin'] as const;
interface ProjectChoice {id:string;title:string;stage?:StageId;stageVersion?:number;executionMode?:'UNDECIDED'|'NON_SOFTWARE'|'SOFTWARE'}
function validProjectId(value:unknown):value is string {
 return typeof value==='string' && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);
}
export function addDesignComparisonOutline(note: string, turkish: boolean): string {
 const tr = ['Yazılımsız süreç seçeneği:', 'Yazılım seçeneği:', 'İki seçenek için ortak kabul kanıtı:'];
 const en = ['Non-software process option:', 'Software option:', 'Common acceptance evidence for both options:'];
 if ([...tr, ...en].some(label => note.split(/\r?\n/).some(line => line.trimStart().startsWith(label)))) return note;
 const next = (note ? note + (note.endsWith('\n') ? '\n' : '\n\n') : '') + (turkish ? tr : en).join('\n\n');
 return next.length <= 4000 ? next : note;
}
export function savedStudioStep(stage:unknown):number {return isStage(stage)?STAGE_IDS.indexOf(stage):0;}
function isStage(value:unknown):value is StageId {
 return typeof value==='string' && (STAGE_IDS as readonly string[]).includes(value);
}
export const DEVELOPER_STAGES = [
  ['Talep','Request','İhtiyacı kendi sözlerinizle anlatın.','Describe the need in your own words.'],
  ['Analiz','Analysis','Proje ve destek kaynaklarını inceleyin. Başarı ölçütlerini belirleyin.','Review project and support sources. Define acceptance criteria.'],
  ['Tasarım','Design','Kullanıcı akışını, ekranları ve erişilebilirliği tasarlayın.','Design the user flow, screens and accessibility.'],
  ['NextCode’da geliştirme','Build in NextCode','Onaylanan analizden modül kodu ve testleri hazırlayın.','Prepare module code and tests from the approved analysis.'],
  ['Yerelde çalıştır ve test et','Run and test locally','Modülü yerelde çalıştırın ve kabul ölçütlerine göre bağımsız sınayın.','Run the module locally and verify independently against the acceptance criteria.'],
  ['İnsan onayı','Human decision','Test kanıtını inceleyin ve kararı yetkili kişiye bırakın.','Review test evidence and leave the decision with an authorized person.'],
  ['GitHub yayını','GitHub release','Yalnız yerelde doğrulanan ve yetkili insanın onayladığı revizyonu yayımlayın.','Release only the locally verified revision approved by an authorized person.']
] as const;

const SERVICE_STAGES = [
 ['Talep ve görüşme','Request and discussion','İhtiyacı ve paydaş görüşlerini kayda alın.','Record the need and stakeholder input.'],
 DEVELOPER_STAGES[1],
 ['Hizmet tasarımı','Service design','İş akışını, sorumlulukları ve erişilebilirliği tasarlayın.','Design the workflow, responsibilities and accessibility.'],
 ['Hizmeti uygula','Carry out the service','Planlanan hizmeti uygulayın ve yapılan işi belgeleyin.','Carry out the planned service and document the work.'],
 ['Doğrulama','Validation','Sonucu kabul ölçütleriyle karşılaştırın ve kanıtı kaydedin.','Compare the outcome against acceptance criteria and record the evidence.'],
 DEVELOPER_STAGES[5],
 ['Sonuç','Result','Sonucu ve izleme gereksinimlerini özetleyin.','Summarize the outcome and follow-up needs.']
] as const;

@Component({
 selector:'nd-nextdeveloper-workspace',standalone:true,imports:[RouterLink,NgTemplateOutlet,NextShieldSyntheticComponent,ModuleIconComponent],
 changeDetection:ChangeDetectionStrategy.OnPush,
 templateUrl:'./nextdeveloper-workspace.page.html',
 styles:[`
 :host{display:block}.dev-space{display:grid;gap:1rem;width:100%;max-width:var(--nd-workspace-inner-max,76rem);margin-inline:auto}
 .studio-banner{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.6rem 1.5rem;position:relative;isolation:isolate;overflow:hidden;padding:clamp(1.1rem,3vw,2.6rem);border-radius:1.2rem;border:1px solid var(--nd-border,#aab8bc);background:var(--nd-surface,Canvas)}
 .studio-banner--main{background:radial-gradient(ellipse at 90% 0,#265b66 0,transparent 66%),linear-gradient(120deg,#102139,#15364a);border-color:#478b95;color:#effdfc}
 .studio-banner--main::before{content:"";position:absolute;z-index:-1;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 35px,#97dfec19 36px),repeating-linear-gradient(90deg,transparent 0 35px,#97dfec19 36px);mask-image:linear-gradient(90deg,transparent 10%,#000)}
 .studio-overline{font-weight:800;font-size:.74rem;letter-spacing:.14em}.studio-overline span{display:inline-block;background:#25c2aa;border-radius:50%;width:.6rem;height:.6rem;margin-inline-end:.35rem}
 .studio-banner h1{margin:.2rem 0;font-size:clamp(1.7rem,4.3vw,3.4rem);letter-spacing:-.04em;line-height:1.13}
.studio-banner--main h1{color:#f2fffe}
 .studio-lead{max-width:58ch;margin:.65rem 0;line-height:1.5}.studio-signal{grid-column:1/-1;font-size:.86rem;margin:.2rem 0 0}
 .studio-guide{max-width:68ch;margin-block:.65rem;line-height:1.45}.studio-guide p{margin:.4rem 0}
 .studio-banner__actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:.55rem}
 .studio-banner__actions .nd-btn{min-height:44px;display:inline-flex;align-items:center;gap:.45rem}
 .studio-tools-toggle kbd{font:inherit;font-size:.68rem;padding:.12rem .3rem;border:1px solid currentColor;border-radius:.28rem;white-space:nowrap}
 .studio-layout{display:grid;grid-template-columns:minmax(0,1fr);align-items:start;gap:1rem}
 .studio-layout--tools{grid-template-columns:minmax(0,1fr) minmax(16rem,21rem)}
 .studio-main{display:grid;min-width:0;gap:1rem}
 .studio-toolbox{position:sticky;top:3.65rem;max-height:calc(100dvh - 4.4rem);overflow-y:auto;min-width:0;overscroll-behavior:contain}
 .studio-toolbox .studio-section-heading{align-items:center;margin-bottom:.7rem}
 .studio-toolbox .studio-section-heading label{width:100%}
 .studio-toolbox .studio-section-heading input{width:100%;box-sizing:border-box}
 .studio-toolbox .tool-card{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:.6rem;min-height:44px}
 .studio-toolbox .tool-card nd-module-icon{color:var(--nd-primary,#08777a)}

 .studio-reading-detail[hidden]{display:none!important}
 .studio-deck{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem}
 .studio-detailed .studio-deck{grid-template-columns:minmax(0,2.2fr) minmax(16rem,1fr)}
 .studio-guide h2,.studio-details h2{margin:0 0 .45rem;font-size:1rem;font-weight:700}
 .studio-entry{border-block-start:3px solid var(--nd-primary,#08777a)}.studio-entry h2,.studio-flow h2,.studio-toolbox h2{margin:.16rem 0;font-size:clamp(1.3rem,2.5vw,1.85rem)}
 .studio-flow__list{list-style:none;display:grid;gap:.32rem;margin:.75rem 0;padding:0}
 .studio-flow__list li{display:flex;align-items:center;gap:.65rem;padding:.35rem .55rem;border-radius:.4rem;background:var(--nd-bg,Canvas)}
 .studio-comparison{margin-block:.65rem;padding:.65rem .8rem;border:1px solid var(--nd-border);border-radius:.65rem}
 .studio-comparison summary{font-weight:700;cursor:pointer}
 .studio-comparison__options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem;margin-block:.65rem}
 .studio-comparison__options>div{padding:.65rem;border:1px solid var(--nd-border);border-radius:.55rem;background:var(--nd-surface)}
 .studio-comparison__options h3,.studio-comparison__options p{margin:0}
 .studio-comparison__options p{margin-block-start:.25rem}
 @media(max-width:560px){.studio-comparison__options{grid-template-columns:1fr}}
 .studio-flow__list span{color:var(--nd-primary,#08777a);font-size:.72rem;font-variant-numeric:tabular-nums;font-weight:750}
 .studio-section-heading{display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;gap:.75rem;margin-block-end:1rem}
 .studio-section-heading label{display:grid;gap:.3rem;max-width:100%}
 .studio-section-heading input{min-height:44px;border:1px solid var(--nd-border,#aab8bc);border-radius:.55rem;background:var(--nd-surface,Canvas);color:inherit;font:inherit;padding:.4rem .6rem}
 .studio-toolbox .tool-grid{grid-template-columns:minmax(0,1fr)}
 .studio-details{padding:.4rem .9rem}
 .studio-toolbox .source-card{margin-block-start:.75rem;overflow-wrap:anywhere}
 @media(max-width:1090px){.studio-detailed .studio-layout--tools .studio-deck{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:800px){.studio-layout--tools,.studio-detailed .studio-deck,.studio-banner{grid-template-columns:minmax(0,1fr)}.studio-toolbox{position:static;overflow:visible;max-height:none}.studio-banner__actions{justify-content:flex-start}}
 .studio-lanes,.tool-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.65rem}
 @media(min-width:1450px){.tool-grid{grid-template-columns:repeat(7,minmax(0,1fr))}}
 .studio-lane,.tool-card{padding:.77rem .9rem;border:1px solid var(--nd-border,#aab8bc);border-radius:.72rem;background:var(--nd-surface,Canvas);color:inherit}
 .studio-lane p,.tool-card small{margin:.22rem 0 0}.tool-card small{display:block}.tool-card{text-align:start;cursor:pointer;font:inherit}.tool-card[aria-pressed=true]{border-color:var(--nd-primary,#08777a)}
 .tool-card:hover,.tool-card:focus-visible{outline:2px solid var(--nd-primary,#08777a);outline-offset:2px}
 .lane-kicker{font-weight:750;color:var(--nd-primary,#147468);font-size:.82rem}
 .step textarea#nextdeveloper-intent{min-height:8rem}
 .stage-context{display:flex;align-items:center;flex-wrap:wrap;gap:.45rem;margin-block:.45rem .8rem}
 .stage-context span{display:inline-flex;align-items:center;min-height:28px;padding:.18rem .5rem;border-radius:.45rem;background:var(--nd-bg-subtle,Canvas);font-size:.82rem}
 .stage-context .context-preview{border:1px solid var(--nd-border,#aab8bc)}


 .step p{margin:.5rem 0}.step{padding:clamp(1rem,3vw,1.7rem)}
 .stages{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,7rem),1fr));gap:.45rem}
 .stages button{min-height:44px;padding:.55rem;text-align:start;white-space:normal}
 .stages button[aria-current="step"]{outline:2px solid var(--nd-primary,#107d76);outline-offset:-2px}
 .role-choice,.sources,.step-nav{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center;margin-block:.75rem}
 textarea{display:block;width:100%;box-sizing:border-box;font:inherit;color:inherit;background:var(--nd-surface,#fff);border:1px solid var(--nd-border,#aab8bc);border-radius:.65rem;resize:vertical;padding:.8rem;margin-block:.45rem .7rem}
 select{font:inherit;border:1px solid var(--nd-border,#aab8bc);border-radius:.5rem;padding:.45rem;background:var(--nd-surface,#fff);color:inherit}
 .step-nav{justify-content:space-between}.step-nav button{min-height:44px}
 .source-card{border:1px solid var(--nd-border,#aab8bc);border-radius:.65rem;padding:.65rem .85rem;min-width:min(100%,13rem)}
 .meta{font-size:.86rem;opacity:.85}.request-preview{white-space:pre-wrap;overflow-wrap:anywhere}
 `]
})
export class NextDeveloperWorkspacePage {
 readonly detail=inject(WorkspaceDetailService);
 private readonly i18n=inject(I18nService);
 private readonly http=inject(HttpClient);
 private readonly auth=inject(AuthSessionService);
 private readonly route=inject(ActivatedRoute,{optional:true});
 private readonly router=inject(Router,{optional:true});
 readonly altWorkspace=this.route?.snapshot.data['projectWorkspace']===true;
 readonly currentStagePath=signal('');
 readonly isOpenWorkspace=computed(()=>this.altWorkspace&&!!this.project()&&(STAGE_ROUTES.some(p=>p===this.currentStagePath())||
  (this.currentStagePath()===''&&!!this.linkedWorkspaceId()&&this.linkedWorkspaceId()===this.selectedId())));

 readonly tr=computed(()=>this.i18n.lang()==='tr');
 readonly designGuide=computed(()=>moduleDesignCopy('nextdeveloper',this.i18n.lang()));
 readonly codeEnabled=computed(()=>!this.altWorkspace||this.linkedWorkspaceId()===this.selectedId()&&this.project()?.executionMode==='SOFTWARE');
 readonly planningOnly=computed(()=>this.altWorkspace&&!this.codeEnabled()&&this.project()?.executionMode!=='NON_SOFTWARE');
 readonly stages=computed(()=>this.codeEnabled()?DEVELOPER_STAGES:this.planningOnly()?SERVICE_STAGES.slice(0,3):SERVICE_STAGES);
 readonly activeStage=computed(()=>Math.min(this.view(),this.stages().length-1));
 readonly tools:readonly {id:string;name:string;permissions:readonly string[];tr:string;en:string;url?:string}[]=[
  {id:'nextai',name:'NextAI',url:PROVIDER_CATALOG,permissions:['nextai.view'],tr:'Sağlayıcılar ve modeller',en:'Providers and models'},
  {id:'nextdesign',name:'NextDesign',url:'/api/nextdesign/theme',permissions:['nextdesign.view'],tr:'Arayüz ve tema',en:'Interface and theme'},
  {id:'nextproject',name:'NextProject',url:PROJECTS_API,permissions:['nextproject.view'],tr:'Proje ve kayıtlı aşama',en:'Project and saved stage'},
  {id:'nextsupport',name:'NextSupport',url:SUPPORT_GUIDES,permissions:['nextsupport.view','nextlife.admin'],tr:'Destek rehberleri',en:'Support guides'},
  {id:'nextshield',name:'NextShield',url:'/api/nextshield/health',permissions:['nextshield.view','nextlife.admin'],tr:'Sentetik veri testi',en:'Synthetic data test'},
  {id:'nextapi',name:'NextAPI',permissions:['nextlife.admin'],tr:'API sözleşmeleri',en:'API contracts'},
  {id:'nextethics',name:'NextEthics',permissions:['nextethics.view','nextlife.admin'],tr:'Kural ve insan incelemesi',en:'Rules and human review'},
  {id:'nextroadmap',name:'NextRoadmap',url:ROADMAP_ANALYSIS_URL,permissions:['nextroadmap.view'],tr:'Yetkili, insan onaylı analiz kayıtları',en:'Authorized, human-approved analysis references'},
  {id:'nextcode',name:'NextCode',permissions:['nextcode.view','nextlife.admin'],tr:'Kod ve depo işlemleri',en:'Code and repositories'},
  {id:'nextlog',name:'NextLog',permissions:['nextlog.view','nextlife.admin'],tr:'Projeye bağlı test kanıtları',en:'Project-linked test evidence'},
  {id:'nextvoice',name:'NextVoice',permissions:['nextvoice.view','nextlife.admin'],tr:'Projeye bağlı geri bildirim',en:'Project-linked feedback'},
  {id:'nextdocs',name:'NextDocs',permissions:['nextdocs.view','nextlife.admin'],tr:'Proje belgeleri',en:'Project documents'},
  {id:'nexthumanai',name:'NextHumanAI',permissions:['nexthumanai.view','nextlife.admin'],tr:'İnsan ve yapay zekâ işbirliği',en:'Human and AI collaboration'}
 ];
 readonly visibleTools=computed(()=>this.tools.filter(tool=>(this.codeEnabled()||tool.id!=='nextcode')&&tool.permissions.some(permission=>this.auth.hasPermission(permission))));
 private readonly toolPanelInjector=inject(Injector);
 private readonly toolFilterRef=viewChild<ElementRef<HTMLInputElement>>('toolFilter');
 private readonly toolsToggleRef=viewChild<ElementRef<HTMLButtonElement>>('toolsToggle');
 readonly toolsOpen=signal(true);
 toolsAvailable(){return !this.altWorkspace||this.isOpenWorkspace();}
 toggleToolsPanel(){
  if(!this.toolsAvailable())return;
  const opening=!this.toolsOpen();
  this.toolsOpen.set(opening);
  afterNextRender(()=>{
   const element=opening?this.toolFilterRef()?.nativeElement:this.toolsToggleRef()?.nativeElement;
   element?.focus();
  },{injector:this.toolPanelInjector});
 }
 @HostListener('document:keydown',['$event'])
 onToolsShortcut(event:KeyboardEvent){
  if(!this.toolsAvailable()||event.defaultPrevented||event.repeat||event.isComposing||
    !event.altKey||!event.shiftKey||event.ctrlKey||event.metaKey||event.code!=='KeyA')return;
  event.preventDefault();
  this.toggleToolsPanel();
 }
 readonly toolQuery=signal('');
 readonly showAllTools=signal(false);
 readonly toggleMoreTools=(value:boolean)=>!value;
 private readonly frequentToolIds=['nextai','nextproject','nextsupport','nextshield'];
 readonly filteredTools=computed(()=>{
  const query=searchKey(this.toolQuery());
  const all=this.visibleTools();
  if(query)return all.filter(tool=>searchKey(tool.name+' '+(this.tr()?tool.tr:tool.en)).includes(query));
  if(this.showAllTools())return all;
  const frequent=this.frequentToolIds.flatMap(id=>all.filter(tool=>tool.id===id));
  return frequent.length?frequent:all.slice(0,4);
 });
 readonly selectedTool=signal<(typeof this.tools)[number]|null>(null);
 readonly visibleSelectedTool=computed(()=>this.visibleTools().find(tool=>tool.id===this.selectedTool()?.id));
 readonly toolState=signal<'checking'|'ready'|'auth'|'unavailable'|'pending'>('pending');
 readonly toolRows=signal<StudioRow[]>([]);
 readonly demoResult=signal<{text:string;matches:boolean}|null>(null);
 readonly demoState=signal<'idle'|'running'|'failed'>('idle');
 readonly canTestAI=computed(()=>this.auth.hasPermission('nextai.create'));
 readonly demoPrompt='7 + 5 sonucunu rakam olarak yaz';
 async testProvider(routeId:string){
  if(this.selectedTool()?.id!=='nextai'||!this.canTestAI()||this.demoState()==='running'||
   !this.toolRows().some(row=>row.routeId===routeId&&row.enabled))return;
  const revision=this.toolRevision;
  this.demoResult.set(null);this.demoState.set('running');
  try{
   const response=await firstValueFrom(this.http.post<{text?:unknown}>(PROVIDER_CATALOG+'/'+encodeURIComponent(routeId)+'/generate',{
    module:'NextDeveloper',purpose:'User-triggered synthetic provider test',dataClassification:'PUBLIC',text:this.demoPrompt,maxOutputTokens:32
   },this.req()).pipe(timeout(25000)));
   if(revision!==this.toolRevision)return;
   if(typeof response?.text!=='string'||!response.text.trim())throw new Error('invalid_generation_result');
   const answer=response.text.trim();
   this.demoResult.set({text:answer.slice(0,1000),matches:answer==='12'});this.demoState.set('idle');
  }catch{
   if(revision===this.toolRevision)this.demoState.set('failed');
  }
 }
 readonly apiContracts=computed(()=>NEXTAPI_CATALOG.filter(module=>module.operations.length&&
  (this.codeEnabled()||!['nextcode','nextgithub'].includes(module.name.toLowerCase()))));
 private toolRevision=0;
 async openTool(id:string){
  const tool=this.visibleTools().find(item=>item.id===id);
  if(!tool)return;
  this.toolsOpen.set(true);
  const revision=++this.toolRevision;
  this.selectedTool.set(tool);this.toolRows.set([]);this.demoResult.set(null);this.demoState.set('idle');
  if(!tool.url){this.toolState.set('pending');return;}
  this.toolState.set('checking');
  try{
   const response=await firstValueFrom(this.http.get<unknown>(tool.url,this.req()).pipe(timeout(7000)));
   if(revision!==this.toolRevision)return;
   const data=id==='nextroadmap'?verifiedRoadmapReferences(response):response;
   const rows=studioRows(id,data);
   if(rows===null)throw new Error('invalid_tool_result');
   this.toolRows.set(rows);this.toolState.set('ready');
  }catch(error){
   if(revision!==this.toolRevision)return;
   const status=error instanceof HttpErrorResponse?error.status:0;
   this.toolState.set(status===401||status===403?'auth':'unavailable');
  }
 }
 closeTool(){
  ++this.toolRevision;this.selectedTool.set(null);this.toolRows.set([]);
 }
 async checkSource(name:string){
  if(name==='NextVoice'){
   if(this.selectedId())await this.loadProjectEvidence(this.selectedId());
   return;
  }
  await this.openTool(name.toLowerCase());
 }

 readonly view=signal(0);
 readonly entry=signal('');
 readonly criteria=signal('');
 readonly stageNotes=signal<Record<number,string>>({});
 editStageNote(stage:number,note:string){this.stageNotes.update(notes=>({...notes,[stage]:note.slice(0,4000)}));}
 readonly comparisonOutline = computed(()=>addDesignComparisonOutline(this.stageNotes()[2]??'',this.tr()));
 appendComparisonOutline():void {
   const next=this.comparisonOutline();
   if(next!==(this.stageNotes()[2]??'')) this.editStageNote(2,next);
 }

 readonly role=signal('developer');
 readonly tasks=signal<number|null>(null);
 readonly service=signal<'checking'|'ready'|'auth'|'unavailable'>('checking');
 readonly readStatus=signal<Record<string,string>>({});
 readonly checkingSources=signal(false);
 readonly projects=signal<readonly ProjectChoice[]>([]);
 readonly selectedId=signal('');
 readonly project= computed(()=>this.projects().find(p=>p.id===this.selectedId()));
 readonly viewedMatchesSaved=computed(()=>this.project()?.stage===STAGE_IDS[this.activeStage()]);
 readonly savedStageLabel=computed(()=>{
  const stage=this.project()?.stage;
  return stage ? (this.codeEnabled()?DEVELOPER_STAGES:SERVICE_STAGES)[STAGE_IDS.indexOf(stage)]?.[this.tr()?0:1] : null;
 });
 readonly savingStage=signal(false);
 readonly savingMessage=signal('');
 readonly loadingProjects=signal(false);
 readonly checkedProjects=signal(false);
 private readonly linkedWorkspaceId=signal('');
 private projectsRequest=0;
 private projectQuery:string|null=null;
 readonly canSaveStage=computed(()=>{
  const project=this.project();
  return (!this.altWorkspace||this.linkedWorkspaceId()===this.selectedId())&&this.auth.hasPermission('nextproject.update')&&isStage(project?.stage)&&Number.isSafeInteger(project?.stageVersion)
    &&project?.stage!==STAGE_IDS[this.activeStage()]&&!this.savingStage();
 });
 readonly analysisProject=signal<{title:string;expectedBenefit:string;sourceVersion:string;linked:number}|null>(null);

 readonly sources=[
   {name:'NextProject',url:'/api/nextproject/projects',kind:'project',tr:'Yetkili proje dizini',en:'Authorized project directory'},
   {name:'NextSupport',url:'/api/nextsupport/online/nextdeveloper/guides',kind:'support',tr:'Yetkili NextDeveloper destek rehberleri',en:'Authorized NextDeveloper support guides'},
   {name:'NextVoice',tr:'NextProject API’sindeki projeye bağlı geri bildirim sayısı',en:'Project-linked feedback count from the NextProject API'},
   {name:'NextDocs',tr:'Projeye bağlı belgeler (bağlantı bekliyor)',en:'Project-linked documents (integration pending)'}
 ] as const;
 readonly analysisReference=signal<RoadmapAnalysisReference|null>(null);
 readonly analysisReferenceMissing=signal(false);
 constructor(){
  void this.loadSummary();
  if(this.altWorkspace&&this.route){
   this.route.paramMap.pipe(takeUntilDestroyed()).subscribe(params=>{
    const stage=params.get('stage')??'';
    this.currentStagePath.set(stage);
    const i=STAGE_ROUTES.findIndex(p=>p===stage);
    if(i>=0)this.view.set(i);
   });
   this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params=>{
    const project=params.get('project');
    if(this.projectsRequest&&project===this.projectQuery)return;
    this.projectQuery=project;
    void this.loadProjects(false,true);
   });
  }else{void this.loadProjects();}
  const ref=this.route?.snapshot.queryParamMap.get('analysisRef');
  if(ref&&/^nd-analysis-[a-f0-9]{64}$/.test(ref)){this.step(1);void this.loadAnalysisReference(ref);}
 }
 private async loadAnalysisReference(ref:string){
  try{
   const row=verifiedRoadmapReferences(await firstValueFrom(this.http.get<unknown>(ROADMAP_ANALYSIS_URL,this.req()).pipe(timeout(6000))))?.find(item=>item.referenceId===ref);
   if(row)this.analysisReference.set(row);else this.analysisReferenceMissing.set(true);
  }catch{this.analysisReferenceMissing.set(true);}
 }
 step(n:number){
   if(n<0||n>=this.stages().length)return;
   if(this.altWorkspace&&this.project()&&this.router){void this.openWorkspace(n,this.selectedId());return;}
   this.view.set(n);
 }
 private openWorkspace(step:number,project:string){
   if(!this.router||!validProjectId(project)||!this.projects().some(p=>p.id===project)||!STAGE_ROUTES[step])return;
   return this.router.navigate(['/nextdeveloper','alt-calisma',STAGE_ROUTES[step]],{queryParams:{project}});
 }
 chooseProject(id:string){
  this.selectProject(id);
  if(!this.altWorkspace||!this.router)return;
  if(!this.project()){void this.router.navigate(['/nextdeveloper','alt-calisma']);return;}
  void this.openWorkspace(savedStudioStep(this.project()?.stage),this.selectedId());
 }
 private req(){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};}
 private async loadSummary(){
  try{
   const res=await firstValueFrom(this.http.get<{module:string;taskCount:number}>('/api/nextdeveloper/summary',this.req()).pipe(timeout(7000)));
   if(res.module!=='nextdeveloper'||!Number.isSafeInteger(res.taskCount)){this.service.set('unavailable');return;}
   this.tasks.set(res.taskCount);this.service.set('ready');
  }catch(error){const code=error instanceof HttpErrorResponse?error.status:0;this.service.set(code===401||code===403?'auth':'unavailable');}
 }
 selectProject(id:string,preserveMessage=false){
  if(this.savingStage())return;
  const next=this.projects().some(p=>p.id===id)?id:'';
  if(this.altWorkspace&&this.selectedId()!==next){this.entry.set('');this.criteria.set('');this.stageNotes.set({});this.closeTool();this.readStatus.set({});}
  this.selectedId.set(next);
  if(!preserveMessage)this.savingMessage.set('');this.analysisProject.set(null);
 }
 async loadProjects(preserveMessage=false,routeChanged=false){
  if((this.loadingProjects()&&!routeChanged)||this.savingStage())return;
  const request=++this.projectsRequest;
  const explicit=this.altWorkspace?this.projectQuery:null;
  const requested=validProjectId(explicit)?explicit.toLowerCase():null;
  this.linkedWorkspaceId.set('');
  if(explicit!==null&&this.selectedId()!==requested)this.selectProject('');
  if(!this.auth.hasPermission('nextproject.view')){
   if(explicit!==null)this.selectProject('');
   this.loadingProjects.set(false);this.checkedProjects.set(false);
   this.savingMessage.set(this.tr()?'Projeleri görmek için NextProject görüntüleme yetkisi gerekir.':'NextProject view permission is required to list projects.');return;
  }
  this.loadingProjects.set(true);if(!preserveMessage)this.savingMessage.set('');
  try{
   let choices:ProjectChoice[]=[];
   try{
    const list=await firstValueFrom(this.http.get<ProjectChoice[]>(PROJECTS_API,this.req()).pipe(timeout(7000)));
    if(!Array.isArray(list))throw new Error('invalid_project_list');
    choices=list.filter(p=>validProjectId(p?.id)&&typeof p.title==='string').slice(0,50);
   }catch(error){if(explicit===null)throw error;}
   if(request!==this.projectsRequest)return;
   if(explicit!==null){
    if(!requested){
     this.projects.set(choices);this.selectProject('');this.checkedProjects.set(true);
     this.savingMessage.set(this.tr()?'Proje bağlantısı geçersiz.':'The project link is invalid.');return;
    }
    let match:ProjectChoice;
    try{
      const selected=await firstValueFrom(this.http.get<ProjectChoice>(PROJECTS_API+'/'+requested,this.req()).pipe(timeout(7000)));
      if(selected?.id!==requested||typeof selected.title!=='string')throw new Error('invalid_project_detail');
      match=selected;
     }catch(error){
      if(request!==this.projectsRequest)return;
      this.projects.set(choices);this.selectProject('');this.checkedProjects.set(true);
      const unavailable=error instanceof HttpErrorResponse&&[401,403,404].includes(error.status);
      this.savingMessage.set(unavailable
        ? (this.tr()?'Bu projeye erişilemiyor.':'This project could not be accessed.')
        : (this.tr()?'Bağlantıdaki proje alınamadı.':'Could not load the linked project.'));
      return;
    }
    if(request!==this.projectsRequest)return;
    this.projects.set(choices.some(project=>project.id===requested)?choices.map(project=>project.id===requested?match:project):[match,...choices]);
    this.selectProject(requested,preserveMessage);
    this.linkedWorkspaceId.set(requested);
    if(this.currentStagePath()==='')this.view.set(savedStudioStep(match.stage));
   }else{
    this.projects.set(choices);
    if(!choices.some(project=>project.id===this.selectedId()))this.selectProject('',preserveMessage);
   }
   this.checkedProjects.set(true);
  }catch{
   if(request!==this.projectsRequest)return;
   this.checkedProjects.set(false);
   this.savingMessage.set(this.tr()?'Proje listesi alınamadı.':'Could not load the project list.');
  }finally{if(request===this.projectsRequest)this.loadingProjects.set(false);}
 }
 async saveStage(){
  const project=this.project(),stage=STAGE_IDS[this.activeStage()];
  if(!this.canSaveStage()||!project||!validProjectId(project.id)||project.stageVersion==null||!stage)return;
  this.savingStage.set(true);this.savingMessage.set('');
  let reloadProjects=false;
  try{
   const result=await firstValueFrom(this.http.put<{projectId:string;stage:StageId;stageVersion:number}>(
    '/api/nextproject/projects/'+project.id+'/stage',{stage,expectedVersion:project.stageVersion},this.req()).pipe(timeout(7000)));
   if(result.projectId!==project.id||result.stage!==stage||!Number.isSafeInteger(result.stageVersion)||result.stageVersion!==project.stageVersion+1)throw new Error('invalid_stage_receipt');
   this.projects.update(list=>list.map(p=>p.id===project.id?{...p,stage:result.stage,stageVersion:result.stageVersion}:p));
   this.savingMessage.set(this.tr()?'Mevcut aşama NextProject’e kaydedildi.':'The current stage was saved to NextProject.');
  }catch(e){
   const stale=e instanceof HttpErrorResponse&&e.status===409;
   if(stale){ this.projects.update(list=>list.map(p=>p.id===project.id?{...p,stageVersion:undefined}:p)); reloadProjects=true; }
   this.savingMessage.set(stale?(this.tr()?'Proje güncellenmiş. Güncel aşama yeniden alınıyor; tekrar kaydetmeden önce kontrol edin.':'The project changed. Check the updated stage before saving again.')
    :(this.tr()?'Aşama kaydı doğrulanamadı.':'The stage update could not be verified.'));
  }finally{this.savingStage.set(false);}
  if(reloadProjects)void this.loadProjects(true);
 }
 private async loadProjectEvidence(id:string){
  if(!validProjectId(id))return;
  const url='/api/nextproject/projects/'+id+'/factory-export';
  try{
   const source=await firstValueFrom(this.http.get<{schemaVersion:number;sourceVersion:string;sourceDigest:string;project:{id:string;title:string;expected_benefit:string;feedbackRefs?:unknown[]}}>(url,this.req()).pipe(timeout(7000)));
   if(this.selectedId()!==id||source.schemaVersion!==1||source.project?.id!==id||typeof source.sourceDigest!=='string'||!/^[0-9a-f]{64}$/.test(source.sourceDigest)||source.sourceVersion!=='sha256:'+source.sourceDigest)return;
   this.analysisProject.set({title:source.project.title?.slice(0,160)??'',expectedBenefit:source.project.expected_benefit?.slice(0,1000)??'',sourceVersion:source.sourceVersion,linked:Array.isArray(source.project.feedbackRefs)?source.project.feedbackRefs.length:0});
  }catch{if(this.selectedId()===id)this.analysisProject.set(null);}
 }
 async checkSources(){
  if(this.checkingSources())return;
  const projectAtStart=this.selectedId();
  this.checkingSources.set(true);
  try{
   const result=await Promise.all(this.sources.map(async s=>{
    if(!('url' in s))return [s.name,'pending'] as const;
    try{
     const value=await firstValueFrom(this.http.get<unknown>(s.url,this.req()).pipe(timeout(7000)));
     return [s.name,Array.isArray(value)?'ok:'+value.length:'unavailable'] as const;
    }catch(e){const code=e instanceof HttpErrorResponse?e.status:0;return [s.name,code===401||code===403?'auth':'unavailable'] as const;}
   }));
   if(this.selectedId()!==projectAtStart)return;
   this.readStatus.set(Object.fromEntries(result));
   if(projectAtStart)await this.loadProjectEvidence(projectAtStart);
  }finally{this.checkingSources.set(false);}
 }
 sourceLabel(name:string){
  const verdict=this.readStatus()[name];
  if(verdict?.startsWith('ok:'))return this.tr()?'API yanıtı alındı · '+verdict.slice(3)+' kayıt':'API responded · '+verdict.slice(3)+' records';
  if(verdict==='auth')return this.tr()?'Yetki gerekiyor':'Permission required';
  if(verdict==='unavailable')return this.tr()?'Kaynak kullanılamıyor':'Source unavailable';
  return this.tr()?'Henüz doğrulanmadı':'Not verified';
 }
}

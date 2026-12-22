import { Component, DestroyRef, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextProjectService, Project, QrProjectFeedback, PROJECT_STAGES, ProjectStage, ExecutionMode, ProjectDraft, SupportPlan, SupportPlanData, FundingState, FUNDING_STATES } from './nextproject.service';

type View='overview'|'work'|'sources'|'finance'|'funding';
type Load='idle'|'loading'|'ready'|'error';
type Write='idle'|'saving'|'saved'|'error'|'conflict';
const VIEWS:View[]=['overview','work','sources','finance','funding'];
const FUNDING_LABELS:Record<FundingState,[string,string]>={
 NONE:['Belirlenmedi','Not set'],RESEARCHING:['Araştırılıyor','Researching'],PREPARING:['Hazırlanıyor','Preparing'],
 SUBMITTED_EXTERNALLY:['Dışarıda gönderildi (beyan)','Submitted externally (reported)'],
 AWARDED_EXTERNALLY:['Dışarıda kabul edildi (beyan)','Awarded externally (reported)'],
 NOT_AWARDED:['Kabul edilmedi (beyan)','Not awarded (reported)']
};
const MODES:ExecutionMode[]=['UNDECIDED','SOFTWARE','NON_SOFTWARE'];
const MODE_LABELS={UNDECIDED:['Belirlenmedi','Undecided'],SOFTWARE:['Var','Yes'],NON_SOFTWARE:['Yok','No']};
const STAGE_LABELS={
 REQUEST:['Talep','Request'], ANALYSIS:['Analiz','Analysis'], DESIGN:['Tasarım','Design'],
 DEVELOPMENT:['Uygulama','Implementation'], TEST:['Doğrulama','Validation'],
 HUMAN_REVIEW:['İnsan değerlendirmesi','Human review'], RELEASE:['Sonuç ve paylaşım','Outcome and sharing']
};
const emptyDraft = ():ProjectDraft=>({title:'',problem:'',baseline:'',expectedBenefit:'',reason:'',executionMode:'UNDECIDED',ownerLabel:''});

@Component({
 selector:'app-nextproject',standalone:true,imports:[FormsModule,RouterLink],
 templateUrl:'./nextproject-page.component.html',styleUrl:'./nextproject-page.component.css',
 changeDetection:ChangeDetectionStrategy.OnPush,
})
export class NextProjectPageComponent {
 private readonly api=inject(NextProjectService);
 private readonly auth=inject(AuthService);
 private readonly destroy=inject(DestroyRef);
 private readonly route=inject(ActivatedRoute,{optional:true});
 private readonly router=inject(Router,{optional:true});
 private readonly routePane=VIEWS.find(v=>v===this.route?.snapshot?.data?.['projectPane'])??'overview';
 readonly i18n=inject(I18nService);
 readonly projects=signal<Project[]>([]);
 readonly selected=signal<Project|null>(null);
 readonly listState=signal<Load>('idle');
 readonly detailState=signal<Load>('idle');
 readonly qrState=signal<Load>('idle');
 readonly qrLinks=signal<QrProjectFeedback[]>([]);
 readonly qrPage=signal(0);
 readonly page=signal(0);
 readonly pane=signal<View>(this.routePane);
 readonly supportState=signal<Load>('idle');
 readonly support=signal<SupportPlan|null>(null);
 readonly supportEditing=signal(false);
 readonly fundingStates=FUNDING_STATES;
 private supportSequence=0;
 budgetText='';currency:SupportPlanData['currency']=null;fundingProgramme='';fundingCallRef='';fundingDeadline='';fundingState:FundingState='NONE';
 readonly createOpen=signal(false);
 readonly writeState=signal<Write>('idle');
 readonly editing=signal(false);
 readonly modes=MODES;
 readonly stages=PROJECT_STAGES;
 readonly tabs=VIEWS;
 readonly localStudio=globalThis.location?.hostname==='nextlife.localhost';
 query='';
 draft=emptyDraft();
 workMode:ExecutionMode='UNDECIDED';
 ownerLabel='';
 planning={title:'',problem:'',baseline:'',expectedBenefit:''};
 stageDraft:ProjectStage='REQUEST';
 private selection=0;
 private listSequence=0;
 private qrSequence=0;
 private selectedId:string|null=null;
 private createFingerprint='';
 private createKey='';

 constructor(){
  this.load();
  const project=this.route?.snapshot?.queryParamMap.get('project');
  if(project&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(project))this.select(project);
 }

 text(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
 t(key:string){return this.i18n.translate('project.'+key);}
 can(permission:string){return this.auth.hasPermission(permission);}
 modeLabel(mode:ExecutionMode|undefined){const [tr,en]=MODE_LABELS[mode??'UNDECIDED']??MODE_LABELS.UNDECIDED;return this.text(tr,en);}
 stageLabel(stage:ProjectStage|undefined){const [tr,en]=STAGE_LABELS[stage??'REQUEST']??STAGE_LABELS.REQUEST;return this.text(tr,en);}
 tabLabel(tab:View){return tab==='overview'?this.text('Özet','Overview'):tab==='work'?this.text('Uygulama','Delivery'):tab==='sources'?this.text('Kanıt ve etki','Evidence and impact'):tab==='finance'?this.text('Mali yönetim','Financial management'):this.text('AB ve Fon Desteği','EU and grant support');}
 evidenceRevision(){return this.text('Kaynak sürümü','Source revision');}
 contributionLabel(){return this.text('Projenin emek kayıtlarını aç','Open project contributions');}
 matches(i:number){return ['title','problem','baseline','expectedBenefit','reason'][i] as 'title'|'problem'|'baseline'|'expectedBenefit'|'reason';}
 label(i:number){return [this.text('Proje adı','Project name'),this.text('Kimin hangi sorununu çözüyoruz?','Whose problem are we solving?'),this.text('Başlangıç durumu','Baseline'),this.text('Beklenen insan faydası','Expected human benefit'),this.text('Projeyi açma gerekçesi','Reason for starting')][i];}

 load(page=0){
  if(page<0)return;
  const attempt=++this.listSequence;
  this.listState.set('loading');
  this.api.list(this.query.trim(),page).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{if(attempt===this.listSequence){this.projects.set(r);this.page.set(page);this.listState.set('ready');}},
   error:()=>{if(attempt===this.listSequence){this.projects.set([]);this.listState.set('error');}},
  });
 }
 clearSearch(){this.query='';this.load();}
 select(id:string,preservePane=false){
  if(this.writeState()==='saving')return;
  const seq=++this.selection;++this.qrSequence;++this.supportSequence;this.selectedId=id;
  this.supportState.set('idle');this.support.set(null);this.supportEditing.set(false);
  if(this.route&&this.router&&this.router.url.startsWith('/nextproject')&&this.route.snapshot?.queryParamMap.get('project')!==id)
   void this.router.navigate([],{relativeTo:this.route,queryParams:{project:id},queryParamsHandling:'merge',replaceUrl:true});
  this.qrState.set('idle');this.qrLinks.set([]);this.qrPage.set(0);this.selected.set(null);
  if(!preservePane)this.pane.set(this.routePane);
  this.editing.set(false);this.writeState.set('idle');this.detailState.set('loading');
  this.api.detail(id).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{if(seq===this.selection){this.useProject(r);this.detailState.set('ready');if(this.pane()==='finance'||this.pane()==='funding')this.loadSupport();}},
   error:()=>{if(seq===this.selection)this.detailState.set('error');},
  });
 }
 reloadSelection(){if(this.selectedId)this.select(this.selectedId,true);}
 private useProject(project:Project){
  this.selected.set(project);
  this.workMode=project.executionMode??'UNDECIDED';this.ownerLabel=project.ownerLabel??'';this.stageDraft=project.stage??'REQUEST';
  this.planning={title:project.title,problem:project.problem??'',baseline:project.baseline??'',expectedBenefit:project.expected_benefit??''};
 }
 showCreate(){
  if(!this.can('nextproject.create')||this.writeState()==='saving')return;
  this.createOpen.set(true);this.writeState.set('idle');this.createFingerprint='';
 }
 cancelCreate(){if(this.writeState()!=='saving'){this.createOpen.set(false);this.writeState.set('idle');}}
 create(){
  if(this.writeState()==='saving'||!this.can('nextproject.create'))return;
  const d=this.draft;
  const payload:ProjectDraft={title:d.title.trim(),problem:d.problem.trim(),baseline:d.baseline.trim(),expectedBenefit:d.expectedBenefit.trim(),reason:d.reason.trim(),executionMode:d.executionMode,ownerLabel:d.ownerLabel?.trim()||null};
  if(!payload.title||payload.problem.length<10||!payload.baseline||!payload.expectedBenefit||payload.reason.length<10)return;
  const fingerprint=JSON.stringify(payload);
  if(fingerprint!==this.createFingerprint){this.createFingerprint=fingerprint;this.createKey=crypto.randomUUID();}
  this.writeState.set('saving');
  this.api.create(payload,this.createKey).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{this.draft=emptyDraft();this.createOpen.set(false);this.writeState.set('idle');this.select(r.id);this.load();},
   error:e=>this.writeError(e),
  });
 }
 startEdit(){
  const current=this.selected();if(!current||!this.can('nextproject.update')||this.writeState()==='saving')return;
  this.useProject(current);this.editing.set(true);this.writeState.set('idle');
 }
 stopEdit(){if(this.writeState()!=='saving'){this.editing.set(false);this.writeState.set('idle');}}
 saveExecution(){
  const p=this.selected();if(!p||!this.editing()||this.writeState()==='saving'||!this.can('nextproject.update')||!Number.isSafeInteger(p.executionVersion))return;
  const ownerLabel=this.ownerLabel.trim()||null;
  const title=this.planning.title.trim(),problem=this.planning.problem.trim(),baseline=this.planning.baseline.trim(),expectedBenefit=this.planning.expectedBenefit.trim();
  if(!title||problem.length<10||!baseline||!expectedBenefit)return;
  if(this.workMode===(p.executionMode??'UNDECIDED')&&ownerLabel===(p.ownerLabel??null)&&title===p.title&&problem===(p.problem??'')&&baseline===(p.baseline??'')&&expectedBenefit===(p.expected_benefit??'')){this.stopEdit();return;}
  this.writeState.set('saving');
  this.api.updateExecution(p.id,{expectedVersion:p.executionVersion!,executionMode:this.workMode,ownerLabel,title,problem,baseline,expectedBenefit}).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{this.useProject(r);this.editing.set(false);this.writeState.set('saved');this.load(this.page());},
   error:e=>this.writeError(e),
  });
 }
 saveStage(){
  const p=this.selected();
  if(!p||!this.can('nextproject.update')||this.writeState()==='saving'||!Number.isSafeInteger(p.stageVersion)||this.stageDraft===(p.stage??'REQUEST'))return;
  this.writeState.set('saving');
  this.api.updateStage(p.id,{stage:this.stageDraft,expectedVersion:p.stageVersion!}).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{this.useProject({...p,stage:r.stage,stageVersion:r.stageVersion});this.writeState.set('saved');this.load(this.page());},
   error:e=>this.writeError(e),
  });
 }
 private writeError(error:unknown){this.writeState.set(error instanceof HttpErrorResponse&&error.status===409?'conflict':'error');}
 openPane(pane:View){
  if(this.writeState()==='saving')return;
  this.pane.set(pane);this.writeState.set('idle');
  if((pane==='finance'||pane==='funding')&&this.supportState()==='idle')this.loadSupport();
 }
 fundingLabel(state:FundingState){const [tr,en]=FUNDING_LABELS[state]??FUNDING_LABELS.NONE;return this.text(tr,en);}
 loadSupport(){
  const p=this.selected();if(!p||this.supportState()==='loading')return;
  const seq=++this.supportSequence;this.supportState.set('loading');this.supportEditing.set(false);
  this.api.supportPlan(p.id).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{if(seq===this.supportSequence){this.support.set(r);this.supportState.set('ready');}},
   error:()=>{if(seq===this.supportSequence)this.supportState.set('error');},
  });
 }
 editSupport(){
  const s=this.support();if(!s||!this.can('nextproject.update')||this.writeState()==='saving')return;
  this.budgetText=s.plannedBudget??'';this.currency=s.currency;
  this.fundingProgramme=s.fundingProgramme??'';this.fundingCallRef=s.fundingCallRef??'';this.fundingDeadline=s.fundingDeadline??'';this.fundingState=s.fundingState;
  this.supportEditing.set(true);this.writeState.set('idle');
 }
 cancelSupport(){if(this.writeState()!=='saving'){this.supportEditing.set(false);this.writeState.set('idle');}}
 validBudget(){
  const decimal=this.budgetText.trim();
  return !decimal&&!this.currency||!!this.currency&&/^(0|[1-9][0-9]{0,11})(\.[0-9]{1,2})?$/.test(decimal);
 }
 saveSupport(){
  const project=this.selected(),s=this.support(),pane=this.pane();
  if(!project||!s||!this.supportEditing()||!this.can('nextproject.update')||this.writeState()==='saving')return;
  const body:SupportPlanData&{expectedVersion:number}={
    expectedVersion:s.version,currency:s.currency,plannedBudget:s.plannedBudget,fundingProgramme:s.fundingProgramme,
    fundingCallRef:s.fundingCallRef,fundingDeadline:s.fundingDeadline,fundingState:s.fundingState
  };
  if(pane==='finance'){
   if(!this.validBudget())return;
   body.currency=this.currency;body.plannedBudget=this.budgetText.trim()||null;
  }else if(pane==='funding'){
   body.fundingProgramme=this.fundingProgramme.trim()||null;body.fundingCallRef=this.fundingCallRef.trim()||null;
   body.fundingDeadline=this.fundingDeadline||null;body.fundingState=this.fundingState;
  }else return;
  this.writeState.set('saving');
  this.api.updateSupport(project.id,body).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{this.support.set(r);this.supportEditing.set(false);this.writeState.set('saved');},
   error:e=>this.writeError(e),
  });
 }
 loadQrLinks(page=0){
  const project=this.selected();if(!project||page<0||this.qrState()==='loading')return;
  const sequence=++this.qrSequence;this.qrState.set('loading');this.qrLinks.set([]);
  this.api.qrFeedback(project.id,page).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{if(sequence===this.qrSequence){this.qrLinks.set(r);this.qrPage.set(page);this.qrState.set('ready');}},
   error:()=>{if(sequence===this.qrSequence)this.qrState.set('error');},
  });
 }
}

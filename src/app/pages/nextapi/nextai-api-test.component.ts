import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, computed, inject, input, signal } from '@angular/core';
import { HttpContext, HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiClient } from '@platform/core/http/api-client.service';
import { AuthService } from '@platform/core/auth/auth.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';

interface Route { id:string; name:string; enabled:boolean; local:boolean; modelId?:string; connectionId?:string; classification?:string; publicOnly?:boolean }
interface Agent { name:string; routeId:string; enabled:boolean; dataClassification:string }
interface Result { text:string; modelId:string; connectionId:string; fallbackUsed:boolean;
  requiresHumanReview:boolean; verified:boolean; executedActions:unknown[] }
type Classification='PUBLIC'|'INTERNAL'|'CONFIDENTIAL';
const levels=['PUBLIC','INTERNAL','CONFIDENTIAL','RESTRICTED'];
export function nextAiExampleClassification(route:Route):Classification|null {
  const value=route.classification || (route.publicOnly?'PUBLIC':'INTERNAL');
  if(value!=='PUBLIC'&&value!=='INTERNAL'&&value!=='CONFIDENTIAL')return null;
  if((route.publicOnly&&value!=='PUBLIC')||(value==='CONFIDENTIAL'&&!route.local))return null;
  return value;
}
export function allowsNextAiAgent(route:Route,profile:string,request:Classification):boolean {
  const min=levels.indexOf(profile);
  if(min<0||min===3)return false;
  const effective=levels[Math.max(min,levels.indexOf(request))];
  if(route.classification&&route.classification!==effective)return false;
  if(route.publicOnly&&effective!=='PUBLIC')return false;
  return effective!=='CONFIDENTIAL'||(route.local&&route.classification==='CONFIDENTIAL');
}
interface Opinion {routeId:string; modelId:string; connectionId:string; outcome:string; explanation:string}
interface Panel {outcome:string; recommendation:string; opinions:Opinion[]; initialOpinions:Opinion[];
 requiresHumanReview:boolean; verified:boolean; executedActions:unknown[]}
export const validNextAiId=(id:string)=>/^[a-z0-9][a-z0-9-]{0,63}$/.test(id);
export function validNextAiResult(result:Result,route:Route,agent=false):boolean {
  if(!result || typeof result.text!=='string')return false;
  if(agent){
    return !!result.text.trim() && result.requiresHumanReview===true && result.verified===false
      && Array.isArray(result.executedActions) && result.executedActions.length===0
      && (result.fallbackUsed===true || (!!route.modelId && !!route.connectionId && result.modelId===route.modelId && result.connectionId===route.connectionId));
  }
  return !!route.modelId && !!route.connectionId
    && result.modelId===route.modelId && result.connectionId===route.connectionId
    && result.fallbackUsed===false && result.text.trim()==='12';
}

@Component({
 selector:'nd-nextai-api-test',standalone:true,imports:[RouterLink],changeDetection:ChangeDetectionStrategy.OnPush,
 template:`
 <section aria-labelledby="nextai-api-test-title">
  <header><h3 id="nextai-api-test-title">{{tr()?'Canlı API testi':'Live API test'}}</h3>
    <button type="button" [disabled]="loading()||busy()" (click)="load()">{{tr()?'Yenile':'Refresh'}}</button>
  </header>
  <div class="switch" role="group" [attr.aria-label]="tr()?'Test türü':'Test type'">
   <button type="button" [attr.aria-pressed]="mode()==='model'" [disabled]="busy()" (click)="selectMode('model')">{{tr()?'Model':'Model'}}</button>
   <button type="button" [attr.aria-pressed]="mode()==='agent'" [disabled]="busy()" (click)="selectMode('agent')">{{tr()?'Ajan':'Agent'}}</button>
  </div>
  @if(loading()){
   <p role="status">{{tr()?'Liste yükleniyor…':'Loading…'}}</p>
  } @else if(loadError()){
   <p role="alert">{{tr()?'Yetkili NextAI listesi alınamadı.':'Could not load the authorized NextAI list.'}}</p>
  } @else if(mode()==='agent'&&agentError()){
   <p role="alert">{{tr()?'Ajan listesi alınamadı.':'Could not load the agent list.'}}</p>
  } @else if(choices().length){
   <label>{{mode()==='agent'?(tr()?'Ajan seç':'Select an agent'):(tr()?'Model seç':'Select a model')}}
    <select #picker [value]="selected()" [disabled]="busy()" (change)="select(picker.value)">
     <option value="">{{tr()?'Seçin':'Select'}}</option>
     @for(row of choices();track row.id){<option [value]="row.id">{{row.name}}</option>}
    </select>
   </label>
   @if(mode()==='agent'){
    <label>{{tr()?'Metin':'Text'}}
     <textarea #textInput rows="4" maxlength="12000" [placeholder]="tr()?'Ajana göndermek istediğiniz metni yazın…':'Write a message for the agent…'" [value]="agentText()" [disabled]="busy()" (input)="updateText(textInput.value)"></textarea>
    </label>
    <label>{{tr()?'Veri türü':'Data classification'}}
     <select #kind [value]="classification()" [disabled]="busy()" (change)="setClassification(kind.value)">
      <option value="CONFIDENTIAL">{{tr()?'Kişisel veri (Gizli)':'Personal data (Confidential)'}}</option>
      <option value="INTERNAL">{{tr()?'Kurum verisi':'Institutional data'}}</option>
      <option value="PUBLIC">{{tr()?'Herkese açık':'Public'}}</option>
     </select>
    </label>
    @if(selected()&&agentAllowed()){
     <fieldset><legend>{{tr()?'Değerlendirme':'Review method'}}</legend>
      <button type="button" [disabled]="busy()" [attr.aria-pressed]="reviewMode()==='single'" (click)="setReview('single')">{{tr()?'Tek model':'Single model'}}</button>
      <button type="button" [disabled]="busy()" [attr.aria-pressed]="reviewMode()==='panel'" (click)="setReview('panel')">{{tr()?'Ortak görüş':'Joint recommendation'}}</button>
      <button type="button" [disabled]="busy()" [attr.aria-pressed]="reviewMode()==='discussion'" (click)="setReview('discussion')">{{tr()?'Tartışma':'Discussion'}}</button>
      @if(reviewMode()!=='single'){
       <p>{{tr()?'Ajanın modeli dahil 2–3 model seçin. Her model metni ayrı alır.':'Select 2–3 models, including the agent model. Each model receives the text separately.'}}</p>
       @if(reviewMode()==='discussion'){<p>{{tr()?'Yalnız yerel modeller. İkinci turda birbirlerinin görüşlerini değerlendirirler.':'Local models only. They review each other’s opinions in the second round.'}}</p>}
       @for(route of panelOptions();track route.id){
        <label class="panel-choice"><input type="checkbox" [checked]="panelSelected().includes(route.id)"
         [disabled]="busy()||isPrimary(route.id)||(!panelSelected().includes(route.id)&&panelSelected().length>=3)"
         (change)="togglePanel(route.id)">{{route.name}} · {{route.local?(tr()?'Yerel':'Local'):(tr()?'Harici':'External')}}</label>
       }
       @if(panelOptions().length<2){<p role="status">{{tr()?'Bir uyumlu model daha gerekli.':'One more compatible model is required.'}}</p>}
      }
     </fieldset>
    }
    @if(selected()&&!agentAllowed()){<p role="status">{{tr()?'Bu ajan seçilen veri türünü desteklemiyor.':'This agent does not support the selected data classification.'}}</p>}
   }
   <div class="test-line">@if(mode()==='model'){<code>7 + 5</code>}
    @if(mode()==='agent'&&!agentText().trim()){
     <button type="button" [disabled]="busy()" (click)="fillSamplePrompt()">{{tr()?'Örnek metin doldur':'Fill sample text'}}</button>
    }
    <button type="button" class="primary-action" [disabled]="busy()||!selected()||!canCreate()||(mode()==='agent'&&(!agentAllowed()||!agentText().trim()||(reviewMode()!=='single'&&panelSelected().length<2)))" (click)="test()">
     {{busy()?(mode()==='agent'?(tr()?'Ajan yanıt hazırlıyor…':'Agent is generating…'):(tr()?'Test ediliyor…':'Testing…')):(mode()==='agent'?(tr()?'Ajanı çalıştır':'Run agent'):(tr()?'Örnek API isteği gönder':'Send sample API request'))}}
    </button>
   </div>
   @if(selected()&&externalCurl()){
    <details class="api-snippet" open>
     <summary>{{tr()?'Dış API çağrı örneği (curl)':'External API request (curl)'}}</summary>
     <pre class="snippet-code">{{externalCurl()}}</pre>
     <button type="button" (click)="copyCurl()">{{curlCopied()?(tr()?'Kopyalandı ✓':'Copied ✓'):(tr()?'API çağrısını kopyala':'Copy API request')}}</button>
    </details>
   }
   @if(!canCreate()){<p>{{tr()?'Test için NextAI üretim yetkisi gerekir.':'Testing requires NextAI generation permission.'}}</p>}
  } @else {
   <p>{{mode()==='agent'?(tr()?'Etkin ve kullanılabilir ajan profili yok.':'No enabled and available agent profiles.'):(tr()?'Etkin model yok.':'No enabled models.')}}</p>
   <a routerLink="/nextai">{{tr()?'NextAI yönetimine git':'Open NextAI management'}}</a>
  }
  @if(panelResult();as report){
   <output role="status" [class.ok]="report.outcome==='AGREEMENT'" [class.fail]="report.outcome!=='AGREEMENT'">
    {{voteLabel(report.outcome)}} @if(report.recommendation){· {{voteLabel(report.recommendation)}}}
    · {{tr()?'İnsan incelemesi gerekli':'Human review required'}}
   </output>
   @for(row of report.opinions;track row.routeId){
    <details class="panel-opinion"><summary>{{routeName(row.routeId)}} · {{voteLabel(row.outcome)}}</summary><p>{{row.explanation}}</p></details>
   }
   @if(report.initialOpinions.length){
    <details class="panel-opinion"><summary>{{tr()?'İlk tur':'First round'}}</summary>
      @for(row of report.initialOpinions;track row.routeId){<p>{{routeName(row.routeId)}} · {{voteLabel(row.outcome)}} · {{row.explanation}}</p>}
    </details>
   }
  }
  @if(outcome(); as result){
   <output role="status" [class.ok]="result.ok" [class.fail]="!result.ok">
    <strong>@if(result.status){HTTP {{result.status}} · }{{result.ok ? (mode()==='agent'?(tr()?'Ajan yanıtı (Taslak)':'Agent response (Draft)'):(tr()?'Test geçti':'Test passed')) : (tr()?'Doğrulanamadı':'Unverified')}}</strong>
    @if(result.ok&&result.text){<div class="agent-reply" dir="auto">{{result.text}}</div>}
   </output>
  }
 </section>`,
 styles:[`
 :host{display:block;margin-block:1rem}section{padding:1rem;border:1px solid var(--nd-border,#ccd7df);border-radius:.75rem}
 header,.test-line,.switch{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap}header{justify-content:space-between}h3{margin:0}
 label{display:grid;gap:.25rem;margin-block:.65rem}select,textarea{width:100%;min-height:2.5rem;padding:.45rem;color:inherit;background:var(--nd-surface,#fff)}
 button{padding:.48rem .75rem;background:var(--nd-surface,#fff);color:inherit;border:1px solid var(--nd-border,#97a7b6);border-radius:.5rem}
 button[aria-pressed=true]{border-color:#087477;box-shadow:inset 0 -2px #087477}button:disabled{opacity:.55}
 output{display:block;margin-block-start:.65rem;padding:.45rem .65rem;border-radius:.4rem;white-space:pre-wrap;overflow-wrap:anywhere}
 fieldset{border:1px solid var(--nd-border,#ccd7df);border-radius:.5rem;margin-block:.9rem;padding:.65rem}.panel-choice{display:flex;align-items:center;gap:.45rem}.panel-opinion{margin-block:.55rem}.panel-opinion p{white-space:pre-wrap;overflow-wrap:anywhere}
 .ok{color:#14532d;background:#dcfce7}.fail{color:#991b1b;background:#fee2e2}
 .primary-action{background:#087477;color:#fff;border-color:#087477;font-weight:650}
 .agent-reply{margin-top:.5rem;padding:.65rem;border-radius:.45rem;background:var(--nd-surface,#fff);color:var(--nd-text,#0f172a);border:1px solid #86efac;white-space:pre-wrap;overflow-wrap:anywhere}
 .api-snippet{margin-block:.85rem;padding:.65rem;border:1px solid var(--nd-border,#ccd7df);border-radius:.5rem;background:var(--nd-bg-subtle,#f8fafc)}
 .api-snippet summary{cursor:pointer;font-weight:650}
 .snippet-code{margin:.55rem 0;padding:.65rem;border:1px solid var(--nd-border,#ccd7df);border-radius:.45rem;background:var(--nd-surface,#fff);font-size:.82rem;white-space:pre-wrap;overflow-wrap:anywhere;user-select:all}
 `]
})
export class NextAiApiTestComponent implements OnInit {
 readonly tr=input(false);
 private readonly api=inject(ApiClient);
 private readonly auth=inject(AuthService);
 private readonly destroy=inject(DestroyRef);
 private readonly options={context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};
 readonly routes=signal<Route[]>([]);
 readonly agents=signal<Record<string,Agent>>({});
 readonly mode=signal<'model'|'agent'>('agent');
 readonly selected=signal('');
 readonly agentText=signal('');
 readonly classification=signal<Classification>('CONFIDENTIAL');
 readonly reviewMode=signal<'single'|'panel'|'discussion'>('single');
 readonly panelSelected=signal<string[]>([]);
 readonly panelResult=signal<Panel|null>(null);
 isPrimary(id:string){return this.agents()[this.selected()]?.routeId===id;}
 readonly panelOptions=computed(()=>{
  const agent=this.agents()[this.selected()];
  if(!agent||!this.agentAllowed())return [];
  const matching=this.routes().filter(r=>r.enabled&&r.modelId&&r.connectionId&&validNextAiId(r.id)
   &&allowsNextAiAgent(r,agent.dataClassification,this.classification())&&(this.reviewMode()!=='discussion'||r.local));
  const primary=matching.find(r=>r.id===agent.routeId);
  if(!primary)return [];
  const distinct=new Set([primary.modelId]);
  return [primary,...matching.filter(r=>{if(distinct.has(r.modelId))return false;distinct.add(r.modelId);return true;})];
 });
 setReview(mode:'single'|'panel'|'discussion'){
  if(this.busy())return;
  this.reviewMode.set(mode);
  const primary=this.panelOptions().find(r=>this.isPrimary(r.id));
  this.panelSelected.set(primary?[primary.id]:[]);this.panelResult.set(null);this.outcome.set(null);
 }
 togglePanel(id:string){
  if(this.busy()||this.isPrimary(id)||!this.panelOptions().some(r=>r.id===id))return;
  this.panelSelected.update(rows=>rows.includes(id)?rows.filter(x=>x!==id):rows.length<3?[...rows,id]:rows);
  this.panelResult.set(null);this.outcome.set(null);
 }
 routeName(id:string){return this.routes().find(r=>r.id===id)?.name??id;}
 voteLabel(id:string){
  const labels:Record<string,[string,string]>={AGREEMENT:['Ortak görüş','Agreement'],DISAGREEMENT:['Görüşler ayrıştı','Disagreement'],
   INCOMPLETE:['Eksik yanıt','Incomplete'],PROCEED:['İlerle önerisi','Recommend proceeding'],REVISE:['Düzeltme önerisi','Recommend revisions'],
   INSUFFICIENT:['Bilgi yetersiz','Insufficient evidence'],UNAVAILABLE:['Yanıt alınamadı','Unavailable'],UNVERIFIED:['Doğrulanamadı','Unverified']};
  return labels[id]?.[this.tr()?0:1]??'—';
 }

 readonly agentAllowed=computed(()=>{
  const choice=this.choices().find(row=>row.id===this.selected());
  const agent=this.agents()[this.selected()];
  return !!choice&&!!agent&&allowsNextAiAgent(choice.route,agent.dataClassification,this.classification());
 });
 updateText(text:string){if(!this.busy()){this.agentText.set(text.slice(0,12000));this.panelResult.set(null);this.outcome.set(null);}}
 fillSamplePrompt(){
  if(this.busy())return;
  this.updateText(this.tr()?'Merhaba, kendini kısaca tanıt ve nasıl yardımcı olabileceğini 2 cümleyle özetle.':'Hello, briefly introduce yourself and summarize how you can help in 2 sentences.');
 }
 setClassification(value:string){
  if(this.busy()||value===this.classification()||(value!=='PUBLIC'&&value!=='INTERNAL'&&value!=='CONFIDENTIAL'))return;
  if(levels.indexOf(value)<levels.indexOf(this.classification()))this.agentText.set('');
  this.classification.set(value);this.setReview('single');
 }
 readonly loading=signal(false);
 readonly loadError=signal(false);
 readonly agentError=signal(false);
 readonly busy=signal(false);
 readonly outcome=signal<{ok:boolean;status?:number;text?:string}|null>(null);
 readonly curlCopied=signal(false);
 readonly externalCurl=computed(()=>{
  const id=this.selected();
  if(!id||!validNextAiId(id))return '';
  const origin=typeof window!=='undefined'&&window.location?.origin?window.location.origin:'https://<NEXTLIFE_DOMAIN>';
  if(this.mode()==='agent'){
   const text=this.agentText().trim()||(this.tr()?'Kısa bir özet hazırla.':'Prepare a short summary.');
   if(this.reviewMode()!=='single'){
    const body=JSON.stringify({routeIds:this.panelSelected(),dataClassification:this.classification(),discussion:this.reviewMode()==='discussion',text},null,2);
    return `curl -sS -X POST "${origin}/api/nextai/agents/${id}/deliberate" \\\n  -H "Authorization: Bearer $NEXTAI_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d '${body.replace(/'/g,"'\\''")}'`;
   }
   const body=JSON.stringify({dataClassification:this.classification(),text},null,2);
   return `curl -sS -X POST "${origin}/api/nextai/agents/${id}/generate" \\\n  -H "Authorization: Bearer $NEXTAI_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d '${body.replace(/'/g,"'\\''")}'`;
  }
  const route=this.choices().find(choice=>choice.id===id)?.route;
  const dataClassification=route?nextAiExampleClassification(route):null;
  if(!dataClassification)return '';
  const body=JSON.stringify({module:'ExternalApp',purpose:'chat',dataClassification,text:this.tr()?'Kısa bir özet hazırla.':'Prepare a short summary.',maxOutputTokens:512},null,2);
  return `curl -sS -X POST "${origin}/api/nextai/gateway/v1/providers/${id}/generate" \\\n  -H "Authorization: Bearer $NEXTAI_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d '${body.replace(/'/g,"'\\''")}'`;
 });
 copyCurl(){
  const text=this.externalCurl();
  if(text&&typeof navigator!=='undefined'&&navigator.clipboard?.writeText){
   void navigator.clipboard.writeText(text).then(()=>this.curlCopied.set(true)).catch(()=>this.curlCopied.set(false));
  }
 }
 readonly choices=computed(()=>{
  const routes=this.routes().filter(r=>r.enabled&&r.modelId&&r.connectionId&&validNextAiId(r.id));
  if(this.mode()==='model')return routes.map(r=>({id:r.id,name:r.name,route:r}));
  return Object.entries(this.agents()).flatMap(([id,a])=>{
   const route=routes.find(r=>r.id===a.routeId);
   return validNextAiId(id)&&a.enabled&&route?[{id,name:a.name,route}]:[];
  });
 });
 ngOnInit(){this.load();}
 canCreate(){return this.auth.hasPermission('nextai.create');}
 selectMode(mode:'model'|'agent'){if(this.busy())return;this.mode.set(mode);this.select('');this.curlCopied.set(false);if(mode==='agent')this.loadAgents();}
 select(id:string){if(!this.busy()){this.selected.set(id);this.curlCopied.set(false);this.setReview('single');}}
 load(){
  if(window.location.hostname!=='nextlife.localhost'||this.loading()||this.busy())return;
  this.select('');this.loading.set(true);this.loadError.set(false);
  this.api.get<Route[]>('nextai/gateway/v1/providers',this.options).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{this.routes.set(Array.isArray(r)?r:[]);this.loading.set(false);if(this.mode()==='agent')this.loadAgents();},
   error:()=>{this.routes.set([]);this.loading.set(false);this.loadError.set(true);}
  });
 }
 private loadAgents(){
  if(window.location.hostname!=='nextlife.localhost')return;
  this.agentError.set(false);
  this.api.get<Record<string,Agent>>('nextai/agents',this.options).pipe(takeUntilDestroyed(this.destroy)).subscribe({
   next:r=>{
    this.agents.set(r??{});
    if(this.mode()==='agent'&&!this.selected()){
     const first=this.choices()[0];
     if(first)this.select(first.id);
    }
   },error:()=>{this.agents.set({});this.agentError.set(true);}
  });
 }
 test(){
  const picked=this.choices().find(row=>row.id===this.selected());
  if(window.location.hostname!=='nextlife.localhost'||!picked||this.busy()||!this.canCreate())return;
  const agent=this.mode()==='agent';
  if(agent&&(!this.agentAllowed()||!this.agentText().trim()))return;
  if(agent&&this.reviewMode()!=='single'){
   const routeIds=this.panelSelected();
   if(routeIds.length<2||!routeIds.every(id=>this.panelOptions().some(r=>r.id===id)))return;
   this.busy.set(true);this.outcome.set(null);this.panelResult.set(null);
   this.api.post<Panel>('nextai/agents/'+picked.id+'/deliberate',{routeIds,text:this.agentText().trim(),
    dataClassification:this.classification(),discussion:this.reviewMode()==='discussion'},this.options)
    .pipe(takeUntilDestroyed(this.destroy)).subscribe({
     next:r=>{this.busy.set(false);if(r?.requiresHumanReview===true&&r.verified===false&&Array.isArray(r.executedActions)&&!r.executedActions.length
      &&Array.isArray(r.opinions)&&Array.isArray(r.initialOpinions)&&r.opinions.length===routeIds.length
      &&r.opinions.every((o,i)=>o.routeId===routeIds[i]))this.panelResult.set(r);else this.outcome.set({ok:false,status:200});},
     error:(err:HttpErrorResponse)=>{this.busy.set(false);this.outcome.set({ok:false,status:err.status||undefined});}
    });
   return;
  }
  this.busy.set(true);this.outcome.set(null);this.panelResult.set(null);
  const path=agent?'nextai/agents/'+picked.id+'/generate':'nextai/gateway/v1/providers/'+picked.id+'/synthetic-test';
  this.api.post<Result>(path,agent?{text:this.agentText().trim(),dataClassification:this.classification()}:{},this.options)
    .pipe(takeUntilDestroyed(this.destroy)).subscribe({
     next:result=>{const ok=validNextAiResult(result,picked.route,agent);this.outcome.set({ok,status:200,text:ok?result.text:undefined});this.busy.set(false);},
     error:(err:HttpErrorResponse)=>{this.outcome.set({ok:false,status:err.status||undefined});this.busy.set(false);}
    });
 }
}

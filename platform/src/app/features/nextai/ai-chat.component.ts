import { AgentCatalogEvents } from './agent-catalog-events.service';
import { Component, DestroyRef, OnInit, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpContext, HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiClient } from '../../core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';

export interface ChatProvider { id:string; name:string; enabled:boolean; local:boolean; publicOnly?:boolean; classification?:string; connectionId?:string; modelId?:string; }
interface ChatResult { text:string; modelId:string; connectionId:string; requestId:string; requiresHumanReview:boolean; verified:boolean; fallbackUsed?:boolean; executedActions:unknown[]; }
interface CompactAgent {id:string;name:string;enabled:boolean;dataClassification:string;effectiveDataClassification?:string;protectionMode?:string;}
interface Message { role:'user'|'assistant'; text:string; modelId?:string; requestId?:string; }
@Component({selector:'app-ai-chat',standalone:true,imports:[FormsModule],template:`
<section class="chat" [class.chat--compact]="compact()" [attr.aria-labelledby]="headingId()">
 <header class="chat-header"><div><span class="chat-eyebrow">NEXTAI</span><h2 [id]="headingId()">{{t('heading')}}</h2><p>{{t('intro')}}</p></div><button type="button" (click)="clear()" [disabled]="busy()||!messages().length">{{t('new')}}</button> @if(!compact()){ <button type="button" (click)="rescanModels()" [disabled]="loading()||busy()||testingLocal()">{{documentLanguageIsTurkish()?'Modelleri tara':'Scan models'}}</button> }</header>
 <div class="chat-routing">
 @if(compact()){
   <section class="assistant-agent-names" aria-labelledby="nexthumanai-agents-heading">
     <h3 id="nexthumanai-agents-heading">{{documentLanguageIsTurkish()?'Ajanlar':'Agents'}}</h3>
     <form class="agent-search" (ngSubmit)="loadAgentNames()">
       <input type="search" name="agentQuery" [(ngModel)]="agentQuery" maxlength="120" [disabled]="busy()||messages().length>0"
        [attr.aria-label]="documentLanguageIsTurkish()?'Ajan adı veya açıklaması':'Agent name or description'"
        [placeholder]="documentLanguageIsTurkish()?'Ad veya açıklamayla ara':'Search by name or description'">
       <button type="submit" [disabled]="agentsLoading()||busy()||messages().length>0">{{documentLanguageIsTurkish()?'Ara':'Search'}}</button>
     </form>
     @if(agentsLoading()){
       <p role="status">{{documentLanguageIsTurkish()?'Ajanlar yükleniyor…':'Loading agents…'}}</p>
     } @else if(agentsUnavailable()){
       <p role="status">{{documentLanguageIsTurkish()?'Ajan listesi alınamadı.':'Agents unavailable.'}}</p>
       <button type="button" (click)="loadAgentNames()">{{t('reload')}}</button>
     } @else if(agentNames().length){
       <select id="nexthumanai-agent-select"
       [style.background-color]="selectedAgent() ? classificationTone(agentEffectiveClass()).background : null"
       [style.color]="selectedAgent() ? classificationTone(agentEffectiveClass()).ink : null"
       [style.border-color]="selectedAgent() ? classificationTone(agentEffectiveClass()).ink : null"
       aria-labelledby="nexthumanai-agents-heading" [ngModel]="agentId" (ngModelChange)="chooseAgent($event)" [disabled]="busy()||messages().length>0">
         <option value="">{{documentLanguageIsTurkish()?'Ajan seçin':'Select an agent'}}</option>
         @for(agent of agentNames();track agent.id){<option [value]="agent.id" [disabled]="!agent.enabled">{{agent.name}}</option>}
       </select>
       @if(selectedAgent() && !agentCanSend() && !loading()){
         <p role="status">{{documentLanguageIsTurkish()?'Bu ajan seçili veri sınıfıyla şu anda kullanılamıyor.':'This agent is not available for the selected data class.'}}</p>
       }
     } @else {
       <p>{{documentLanguageIsTurkish()?(agentQuery.trim()?'Eşleşen ajan yok.':'Kullanabileceğin ajan yok.'):(agentQuery.trim()?'No matching agents.':'No agents available for your account.')}}</p>
     }
   </section>
 }

 @if(compact()){
   @if(selectedAgent(); as agent){
     <p class="hint agent-protection" id="nexthumanai-agent-data-class" aria-live="polite"
       [style.color]="classificationTone(agentEffectiveClass()).ink">
       <strong>{{documentLanguageIsTurkish()?'Koruma:':'Protection:'}} {{agentClassLabel(agentEffectiveClass())}}</strong>
       <br>{{agentProtectionLabel()}}
     </p>
   }
 } @else {
 <div class="privacy-label">{{t('classification')}}</div>
 <div class="privacy-controls">
   <div class="privacy-key" role="group" [attr.aria-label]="t('classification')">
     <button type="button" class="privacy-public" data-class="PUBLIC" [attr.aria-pressed]="classification==='PUBLIC'" [disabled]="busy()||messages().length>0" (click)="changeClassification('PUBLIC')">{{t('public')}}</button>
     <button type="button" class="privacy-internal" data-class="INTERNAL" [attr.aria-pressed]="classification==='INTERNAL'" [disabled]="busy()||messages().length>0" (click)="changeClassification('INTERNAL')">{{t('internal')}}</button>
     <button type="button" class="privacy-confidential" data-class="CONFIDENTIAL" [attr.aria-pressed]="classification==='CONFIDENTIAL'" [disabled]="busy()||messages().length>0" (click)="changeClassification('CONFIDENTIAL')">{{t('confidential')}}</button>
   </div>
   <span class="shield-key" [attr.data-mode]="classification" aria-live="polite">{{shieldPolicyLabel()}}</span>
 </div>
 }
 @if(!compact()){
 <div class="controls"><label>{{t('provider')}}<select [ngModel]="providerId" (ngModelChange)="selectProvider($event)" [class.provider-select-active]="selectedProvider()?.enabled" [class.provider-select-inactive]="!!selectedProvider()&&!selectedProvider()?.enabled" [disabled]="loading()||busy()||testingLocal()||messages().length>0"><option value="">{{t('choose')}}</option>@for(p of providerOptions();track p.id){<option [value]="p.id" [class.provider-opt-active]="p.enabled" [class.provider-opt-inactive]="!p.enabled">{{optionLabel(p)}}</option>}</select></label>
  @if(!compact() && providerOptions().length){
   <div class="provider-grid" role="group" [attr.aria-label]="t('provider')">
    @for(p of providerOptions();track p.id){
     <button type="button" class="provider-chip" [class.provider-working]="p.enabled" [class.provider-pale]="!p.enabled" [class.provider-selected]="providerId===p.id" [attr.aria-pressed]="providerId===p.id" [disabled]="loading()||busy()||testingLocal()||messages().length>0" (click)="selectProvider(p.id)">
      <span class="provider-dot" aria-hidden="true"></span>
      <span class="provider-chip-name">{{providerDisplayName(p)}}</span>
      <small class="provider-chip-meta">{{t(p.local?'local':'external')}}</small>
     </button>
    }
   </div>
  }
 </div>
 }
 </div>
 @if(!compact()){<details class="privacy-details"><summary>{{documentLanguageIsTurkish()?'Konuşma ve veri akışı':'Conversation and data flow'}}</summary><p class="hint">{{t('privacy')}}</p></details>}
 @if(loading()){<p role="status">{{t('loading')}}</p>}
 @if(!compact()&&!loading()&&!selectedProvider()&&classification!=='PUBLIC'&&providers().some(hasActivePublicOnly)&&!compatibleEnabledCount()){
   <p role="status">{{documentLanguageIsTurkish()?'Etkin yerel model yalnızca herkese açık veriyle kullanılabilir. Denemek için “Herkese açık” seçin.':'The active local model accepts public data only. Choose “Public” to try it.'}}</p>
 }
 @if(!compact()&&!loading()&&!providers().length){<p role="status">{{t('emptyProviders')}}</p><button type="button" (click)="load()">{{t('reload')}}</button>}
 @if(selectedProvider() && !selectedProvider()?.enabled){<p role="status">{{t('unavailable')}}</p><button type="button" (click)="openConnectionSettings()">{{connectionSettingsLabel()}}</button>}
 @if(selectedProvider(); as p){@if(p.enabled && !isCompatible(p)){<p role="status">{{incompatibilityMessage(p)}}</p>}}
 @if(!compact()&&classification==='CONFIDENTIAL'&&!selectedProvider()&&!compatibleEnabledCount()&&!publicLocal()){<p role="status">{{t('localRequired')}}</p>}
 @if(!canCreate()){<p role="status">{{t('permission')}}</p>}
 <div class="messages" role="log" [attr.aria-label]="t('history')" aria-live="polite" [attr.aria-busy]="busy()">
 @for(m of messages();track $index){<article [class.user]="m.role==='user'"><strong>{{t(m.role)}}</strong><div class="content" dir="auto">{{m.text}}</div>@if(!compact() && m.modelId){<small>{{m.modelId}} · {{m.requestId}}</small>}
 @if(m.role==='assistant'){<button type="button" class="answer-copy" (click)="copyAnswer(m.text,$index)">{{copiedIndex()===$index?(documentLanguageIsTurkish()?'Kopyalandı':'Copied'):(documentLanguageIsTurkish()?'Yanıtı kopyala':'Copy answer')}}</button>}</article>}
 @if(!messages().length){<p class="hint">{{compact()?(documentLanguageIsTurkish()?'Bir ajan seç ve ilk mesajını yaz.':'Select an agent and write your first message.'):t('empty')}}</p>}
 </div>
 @if(busy()){<p role="status">{{t('waiting')}}</p>}
 @if(error()){<p role="alert" class="error">{{error()}}</p>}
 @if(!compact() && !messages().length){
  <div class="test-example">
    <div><strong>{{t('testExample')}}</strong><p>{{t('testPrompt')}}</p><small>{{t('testExpected')}}</small></div>
    <div class="test-actions">
      @if(canCreate()){
        @if(!selectedProvider() && publicLocal() && classification!=='PUBLIC' && safePublicSelection()){
          <button type="button" class="local-test" (click)="choosePublicLocal()">{{documentLanguageIsTurkish()?'Herkese açık yerel modeli seç':'Select the public local model'}}</button>
        }
        @if(selectedProvider()?.enabled && isCompatible(selectedProvider()!)){
          <button type="button" class="local-test" [disabled]="testingLocal()" (click)="testLocalExample()">{{documentLanguageIsTurkish()?'Seçili modeli test et':'Test selected model'}}</button>
        }
      }
    </div>
    @if(testingLocal()){<p role="status">{{documentLanguageIsTurkish()?'Yerel model yanıtı bekleniyor…':'Waiting for the local model…'}}</p>}
    @if(localTestResult(); as result){<p role="status"><strong>{{result}}</strong></p>}
  </div>
 }
 <form (ngSubmit)="send()"><div class="composer-toolbar"><label [attr.for]="messageId()">{{t('message')}}</label>
  <button type="button" [disabled]="busy()" (click)="pasteMessage(composer)">{{documentLanguageIsTurkish()?'Yapıştır':'Paste'}}</button>
 </div><textarea #composer [id]="messageId()" name="message" [(ngModel)]="text" rows="4" maxlength="10000" [disabled]="busy()"
   [style.background-color]="compact()?classificationTone(agentEffectiveClass()).background:null"
   [style.color]="compact()?classificationTone(agentEffectiveClass()).ink:null"
   [style.border-color]="compact()?classificationTone(agentEffectiveClass()).ink:null"
   [style.--nd-composer-focus]="compact()?classificationTone(agentEffectiveClass()).ink:null" required></textarea><div class="footer"><small>{{t('review')}}</small><button type="submit" [disabled]="busy()||loading()||!text.trim()||!canSend()">{{t('send')}}</button></div></form>
</section>`,styles:[`
.composer-toolbar{display:flex;align-items:center;justify-content:space-between;gap:.65rem;margin-block-end:.35rem}.composer-toolbar button,.answer-copy{min-block-size:36px}.answer-copy{margin-block-start:.5rem}
.privacy-controls,.privacy-key{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap}
.privacy-controls{margin:.7rem 0 .8rem}
.privacy-key button{border:1px solid currentColor;border-radius:999px;padding:.2rem .65rem;font-size:.82rem;font-weight:650}
.privacy-key button[aria-pressed="true"]{outline:2px solid currentColor;outline-offset:2px}
.privacy-key .privacy-public{color:#991b1b;background:#fee2e2}
.privacy-key .privacy-internal{color:#713f12;background:#fef3c7}
.privacy-key .privacy-confidential{color:#14532d;background:#dcfce7}
.test-example{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.65rem;padding:.8rem 1rem;border:1px solid var(--border-color,#d1d5db);border-radius:10px;margin-block:.7rem 1rem}.test-example p{margin:.25rem 0}.test-actions{display:flex;gap:.45rem;flex-wrap:wrap}.local-test{border-color:var(--nd-primary,#08777a);color:var(--nd-primary,#08777a);font-weight:750}.shield-key{color:var(--nd-text,#334155);font-size:.85rem;padding:.25rem .5rem}
:host{display:block}.chat{border:1px solid var(--border-color,#d1d5db);border-radius:16px;padding:1.5rem;margin-block:1rem 2rem;background:var(--surface-color,#fff)}header,.footer{display:flex;justify-content:space-between;align-items:center;gap:1rem}h2{margin:0}header p,.hint,small{opacity:.75}.controls{display:flex;flex-wrap:wrap;gap:1rem;margin-block:1rem}.controls label{width:100%;min-width:0}.controls select{width:100%;box-sizing:border-box}label{display:block;font-weight:600}select,textarea,button{font:inherit;color:inherit;border:1px solid #9ca3af;border-radius:8px;padding:.65rem;background:var(--surface-color,#fff)}select{display:block;margin-top:.4rem;max-width:100%}textarea{display:block;width:100%;box-sizing:border-box;resize:vertical;margin-block:.5rem}button{cursor:pointer}button:disabled{opacity:.5;cursor:default}.messages{max-height:55vh;overflow:auto;display:flex;flex-direction:column;gap:1rem;padding-block:1rem}article{padding:1rem;border-radius:12px;background:var(--background-color,#f3f4f6);max-width:95%;overflow-wrap:anywhere}.user{border-inline-start:3px solid #2563eb}.content{white-space:pre-wrap;margin-block:.5rem}small{overflow-wrap:anywhere}.error{color:#b91c1c}@media(max-width:600px){.chat{padding:1rem}header,.footer{align-items:flex-start;flex-direction:column}.controls,select{width:100%}}

.chat-header{margin-bottom:1.15rem}
.chat--compact{padding:0;margin:0;border:0;background:transparent}
.chat--compact .chat-eyebrow{display:none}
.chat--compact .chat-header{margin-block-end:.6rem}
.chat--compact .chat-header p{display:none}
.chat--compact .chat-routing{border-radius:var(--nd-radius-md)}
.chat--compact :is(select,textarea,.chat-header button){
  background:var(--nd-surface-elevated,var(--nd-surface));border-color:var(--nd-border);color:var(--nd-text);
}
.chat--compact :is(button,select){min-height:44px}
.chat--compact textarea:focus-visible{outline:2px solid var(--nd-composer-focus,var(--nd-primary));outline-offset:2px}
.chat--compact form button[type=submit]{background:var(--nd-primary);color:var(--nd-primary-contrast);border-color:var(--nd-primary)}
.chat--compact .messages article{background:var(--nd-bg-subtle);border-radius:var(--nd-radius-md)}
.chat--compact .messages .user{border-inline-start-color:var(--nd-primary)}
.chat--compact .privacy-key button{min-height:36px}
.chat--compact .footer small{color:var(--nd-text-muted);opacity:1}

.chat--compact .chat-routing{padding:.65rem}
.chat--compact .chat-header{gap:.55rem;align-items:flex-start}
.chat--compact .chat-header h2{font-size:1.08rem}
.chat--compact .chat-header p{font-size:.83rem;margin:.25rem 0}
.chat--compact .messages{max-height:35dvh}
.chat--compact .footer{flex-wrap:wrap}

.chat-eyebrow{display:inline-block;margin-bottom:.25rem;font-size:.73rem;letter-spacing:.13em;font-weight:800;color:var(--nd-primary,#08777a)}
.chat-routing{padding:1rem 1.05rem;border:1px solid var(--nd-border,#d1d5db);border-radius:.85rem;background:var(--nd-bg-subtle,var(--nd-surface,#fff))}
.privacy-label{font-size:.86rem;font-weight:750}
.chat-routing .privacy-controls{margin:.45rem 0 .9rem}
.chat-routing .controls{margin:0}
.chat-routing .privacy-key button{min-height:36px}
 .chat-routing .privacy-controls--menu{display:block;margin:.25rem 0}
 .chat--compact .classification-select{width:100%;min-height:44px;font-weight:700}
 .chat--compact .classification-select option{background:var(--nd-surface,Canvas);color:var(--nd-text,CanvasText)}
 .chat--compact .chat-routing .shield-key{margin:.3rem 0 .65rem;padding-inline:0}
.chat-routing select{min-height:44px}
.chat-routing select.provider-select-active{color:#14532d;border-color:#15803d;background:#f0fdf4;font-weight:700}
.chat-routing select.provider-select-inactive{color:#94a3b8;border-color:#cbd5e1;background:#f8fafc}
option.provider-opt-active{color:#14532d;font-weight:700}
option.provider-opt-inactive{color:#94a3b8}
.provider-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:.5rem;width:100%;margin-top:.35rem}
.provider-chip{display:flex;flex-direction:column;align-items:flex-start;gap:.18rem;text-align:start;padding:.55rem .75rem;border-radius:10px;transition:opacity .15s,border-color .15s,background-color .15s}
.provider-chip-name{display:flex;align-items:center;gap:.35rem;font-size:.88rem;line-height:1.25}
.provider-chip-meta{font-size:.75rem;opacity:.88}
.provider-dot{display:inline-block;width:8px;height:8px;border-radius:999px;background:currentColor;margin-bottom:.1rem}
.provider-chip.provider-working{color:#14532d;background:#f0fdf4;border:1.5px solid #15803d;font-weight:700}
.provider-chip.provider-working:hover:not(:disabled){background:#dcfce7}
.provider-chip.provider-working.provider-selected{background:#dcfce7;border-color:#14532d;outline:2px solid #14532d;outline-offset:1px}
.provider-chip.provider-pale{color:#94a3b8;background:#f8fafc;border:1px dashed #cbd5e1;opacity:.55;font-weight:500}
.provider-chip.provider-pale:hover:not(:disabled){opacity:.78}
.provider-chip.provider-pale.provider-selected{opacity:.88;outline:2px solid #94a3b8;outline-offset:1px}
.privacy-details{margin:.7rem 0 .45rem;font-size:.85rem}
.privacy-details summary{cursor:pointer;color:var(--nd-primary,#08777a)}
.messages:empty{display:none}
.test-example{margin-block:.55rem 1rem;background:var(--nd-surface,#fff)}
.test-example [role=status]{flex-basis:100%;margin:0}
.agent-search{display:flex;gap:.35rem;margin-bottom:.45rem}.agent-search input{min-width:0;flex:1;font:inherit;padding:.4rem;border:1px solid var(--nd-border,#84929f);border-radius:.4rem;background:var(--nd-surface,Canvas);color:inherit}.assistant-agent-names{margin-block:.05rem .65rem;padding:0 0 .6rem;border-block-end:1px solid var(--nd-border,#d8e2e8)}.assistant-agent-names h3{margin:.15rem 0 .4rem;font-size:.92rem}.assistant-agent-names p{margin:.2rem 0;font-size:.82rem}.assistant-agent-names ul{margin:0;padding:0;list-style:none;display:grid;gap:.3rem}.assistant-agent-names li{padding:.45rem .6rem;border:1px solid var(--nd-border,#d8e2e8);border-radius:.5rem;background:var(--nd-surface,Canvas);overflow-wrap:anywhere;font-size:.82rem;font-weight:650}
`]})
export class AiChatComponent implements OnInit {
 private readonly catalogEvents=inject(AgentCatalogEvents);private agentListRefreshPending=false;private readonly api=inject(ApiClient);private readonly auth=inject(AuthService);private readonly destroyRef=inject(DestroyRef);
 readonly i18n=inject(I18nService);readonly providers=signal<ChatProvider[]>([]);readonly messages=signal<Message[]>([]);
 readonly configureConnection=output<string>();
 readonly compact=input(false);
 readonly copiedIndex=signal(-1);
 async copyAnswer(value:string,index:number){
  try{await navigator.clipboard.writeText(value);this.copiedIndex.set(index);}
  catch{this.error.set(this.documentLanguageIsTurkish()?'Kopyalanamadı. Yanıtı seçip kopyalayabilirsin.':'Could not copy. Select the answer to copy it.');}
 }
 async pasteMessage(field:HTMLTextAreaElement){
  if(this.busy())return;
  const startingText=this.text;
  const selectionStart=field.selectionStart??startingText.length;
  const selectionEnd=field.selectionEnd??selectionStart;
  try{
   const pasted=(await navigator.clipboard.readText()).replace(/\r\n?/g,'\n');
   if(this.busy()||!pasted)return;
   const start=this.text===startingText?selectionStart:(field.selectionStart??this.text.length);
   const end=this.text===startingText?selectionEnd:(field.selectionEnd??start);
   const limit=field.maxLength>0?field.maxLength:10000;
   if(this.text.length-(end-start)+pasted.length>limit){
    this.error.set(this.documentLanguageIsTurkish()?'Pano metni mesaj sınırını aşıyor. Daha kısa bir bölüm yapıştırın.':'Clipboard text exceeds the message limit. Paste a shorter selection.');
    return;
   }
   this.text=this.text.slice(0,start)+pasted+this.text.slice(end);
   field.value=this.text;
   field.focus();
   field.setSelectionRange(start+pasted.length,start+pasted.length);
   this.error.set('');
  }catch{
   this.error.set(this.documentLanguageIsTurkish()?'Panoya erişilemedi. Mesaj alanında ⌘V veya Ctrl+V kullanın.':'Clipboard access was unavailable. Use ⌘V or Ctrl+V in the message field.');
  }
 }
 readonly agentNames=signal<CompactAgent[]>([]);
 agentId='';agentQuery='';
 readonly agentsLoading=signal(false);
 readonly agentsUnavailable=signal(false);
 readonly headingId=computed(()=>this.compact()?'nexthumanai-chat-heading':'chat-heading');
 readonly messageId=computed(()=>this.compact()?'nexthumanai-message':'nextai-message');
 readonly publicLocal=computed(()=>this.providers().find(p=>p.enabled&&p.local&&p.publicOnly===true));
 readonly testingLocal=signal(false);
 readonly localTestResult=signal('');
 safePublicSelection(){return !this.text.trim()||this.text.trim()===this.t('testPrompt');}
 choosePublicLocal(){
  const provider=this.publicLocal();
  if(!provider||!this.safePublicSelection()||this.busy()||this.messages().length)return;
  this.changeClassification('PUBLIC');this.providerId=provider.id;
 }
 testLocalExample(){
  const provider=this.selectedProvider();
  if(!provider||!provider.enabled||!this.isCompatible(provider)||!this.canCreate()||this.testingLocal())return;
  this.testingLocal.set(true);this.localTestResult.set('');
  this.api.post<ChatResult>('nextai/gateway/v1/providers/'+encodeURIComponent(provider.id)+'/synthetic-test',{},this.options())
   .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
    next:result=>{
     this.testingLocal.set(false);
     const matching=result?.modelId===provider.modelId&&result?.connectionId===provider.connectionId&&result?.fallbackUsed===false;
     if(matching&&result.text?.trim()==='12')this.localTestResult.set(provider.name+' · '+(this.documentLanguageIsTurkish()?'12 · Test geçti':'12 · Test passed'));
     else this.localTestResult.set(provider.name+' · '+(this.documentLanguageIsTurkish()?'Test sonucu doğrulanmadı.':'Test result unverified.'));
    },
    error:()=>{
     this.testingLocal.set(false);
     this.localTestResult.set(provider.name+' · '+(this.documentLanguageIsTurkish()?'Seçili model test edilemedi.':'Could not test the selected model.'));
    }
   });
 }
 readonly loading=signal(false);readonly busy=signal(false);readonly error=signal('');
 providerId='';classification='CONFIDENTIAL';text='';
 classificationTone(value=this.classification){
  return value==='PUBLIC'?{background:'#fee2e2',ink:'#991b1b'}
    :value==='INTERNAL'?{background:'#fef3c7',ink:'#713f12'}
    :{background:'#dcfce7',ink:'#14532d'};
 }
 t(key:string){return this.i18n.translate('ai.chat.'+key);}canCreate(){return this.auth.hasPermission('nextai.create');}
 readonly hasActivePublicOnly=(provider:ChatProvider)=>provider.enabled&&provider.publicOnly===true;
 readonly isEnabledProvider=(provider:ChatProvider)=>provider.enabled;
 documentLanguageIsTurkish(){return document.documentElement.lang==='tr';}
 providerDisplayName(p:ChatProvider){return p.name.replace(/\s*·\s*NextShield\b/gi,'').trim();}
 providerOptions(){
  const groups=new Map<string,ChatProvider[]>();
  for(const item of this.providers()){
   if(this.compact()&&!item.enabled)continue;
   const key=this.providerDisplayName(item).toLocaleLowerCase();
   const list=groups.get(key);
   if(list)list.push(item);else groups.set(key,[item]);
  }
  const picked:ChatProvider[]=[];
  for(const variants of groups.values()){
   const best=variants.find(v=>v.enabled&&this.isCompatible(v))
     ??variants.find(v=>this.isCompatible(v))
     ??variants.find(v=>v.enabled)
     ??variants[0];
   if(best)picked.push(best);
  }
  return this.compact()?picked:[...picked.filter(p=>p.enabled),...picked.filter(p=>!p.enabled)];
 }
 selectedProvider(){return this.providers().find(p=>p.id===this.providerId);}
 isCompatible(provider:ChatProvider,classification=this.classification){
  if(provider.classification&&provider.classification!==classification)return false;
  if(provider.publicOnly&&classification!=='PUBLIC')return false;
  if(classification==='CONFIDENTIAL'&&!provider.local)return false;
  return true;
 }
 compatibleEnabledCount(){return this.providers().filter(p=>p.enabled&&this.isCompatible(p)).length;}
 optionLabel(p:ChatProvider){
  return `${this.providerDisplayName(p)} · ${this.t(p.local?'local':'external')} · ${this.i18n.translate(p.enabled?'ai.workspace.ready':'ai.management.disabled')}`;
 }
 incompatibilityMessage(p:ChatProvider){
  const tr=this.documentLanguageIsTurkish();
  if(p.publicOnly||p.classification==='PUBLIC')return tr
    ?'Seçili model yalnızca herkese açık veriyle kullanılabilir. Devam etmek için “Herkese açık” veri sınıfını seçin.'
    :'The selected model accepts public data only. Choose “Public” to continue.';
  if(p.classification==='CONFIDENTIAL')return tr
    ?'Seçili model yalnızca Kişisel Veriler (Gizli) veri sınıfıyla kullanılabilir.'
    :'The selected model requires Personal Data (Confidential) classification.';
  return this.t('localRequired');
 }
 selectProvider(id:string){
  this.providerId=!this.compact()||this.providers().some(p=>p.id===id&&p.enabled)?id:'';
  this.localTestResult.set('');
  this.error.set('');
  const p=this.selectedProvider();
  if(!p||this.busy()||this.messages().length)return;
  if(p.classification==='CONFIDENTIAL'&&this.classification!=='CONFIDENTIAL'){
   this.classification='CONFIDENTIAL';
  }else if(p.enabled&&(p.publicOnly||p.classification==='PUBLIC')&&this.classification!=='PUBLIC'&&this.safePublicSelection()){
   this.classification='PUBLIC';
  }else if(p.enabled&&!p.local&&this.classification==='CONFIDENTIAL'&&this.safePublicSelection()){
   this.classification='INTERNAL';
  }
 }
 changeClassification(value:string){
  if(this.busy()||this.messages().length||!['PUBLIC','INTERNAL','CONFIDENTIAL'].includes(value)||(this.compact()&&!this.agentClassAllowed(value)))return;
  this.classification=value;
  const current=this.selectedProvider();
  if(current){
   const key=this.providerDisplayName(current).toLocaleLowerCase();
   const match=this.providers().find(v=>this.providerDisplayName(v).toLocaleLowerCase()===key&&v.enabled&&this.isCompatible(v,value));
   const fallback=this.compact()?undefined:this.providers().find(v=>this.providerDisplayName(v).toLocaleLowerCase()===key&&this.isCompatible(v,value));
   if(match||fallback)this.providerId=(match??fallback)!.id;
  }
  this.localTestResult.set('');
  this.error.set('');
 }

 canSend(){if(this.compact())return this.canCreate()&&this.agentCanSend();const p=this.selectedProvider();return this.canCreate()&&!!p?.enabled&&this.isCompatible(p);}
 selectedAgent(){return this.agentNames().find(a=>a.id===this.agentId);}
 private readonly agentClasses=['PUBLIC','INTERNAL','CONFIDENTIAL','RESTRICTED'];
 agentClassAllowed(value:string){
  const a=this.selectedAgent();
  if(!a)return true;
  return this.agentClasses.indexOf(value)>=this.agentClasses.indexOf(a.dataClassification);
 }
 agentClassLabel(value:string){
  switch(value){case 'PUBLIC':return this.t('public');case 'INTERNAL':return this.t('internal');
   case 'CONFIDENTIAL':return this.t('confidential');default:return this.documentLanguageIsTurkish()?'Kısıtlı':'Restricted';}
 }
 chooseAgent(id:string){
  if(this.busy()||this.messages().length)return;
  const a=this.agentNames().find(agent=>agent.id===id&&agent.enabled);
  this.agentId=a?.id??'';
  if(a && !this.agentClassAllowed(this.classification) && ['PUBLIC','INTERNAL','CONFIDENTIAL'].includes(a.dataClassification)){
   this.classification=a.dataClassification;
  }
  this.error.set('');
 }
 agentEffectiveClass(){
  const effective=this.selectedAgent()?.effectiveDataClassification;
  return effective&&this.agentClasses.includes(effective)?effective:'CONFIDENTIAL';
 }
 agentProtectionLabel(){
  const tr=this.documentLanguageIsTurkish();
  const mode=this.selectedAgent()?.protectionMode;
  switch(mode){
   case 'NONE':return tr?'NextShield kapalı. Yazdıklarınız filtrelenmez; kişisel veya gizli bilgi girmeyin.':'NextShield is off. Your messages are not filtered; do not enter personal or confidential information.';
   case 'STANDARD':return this.agentEffectiveClass()==='INTERNAL'
    ?(tr?'Kurum verileri için normal NextShield filtresi etkin.':'The standard NextShield filter for organizational data is active.')
    :(tr?'Normal NextShield filtresi etkin.':'The standard NextShield filter is active.');
   case 'STRICT':return tr?'Kişisel veriler için üst düzey NextShield koruması etkin. Veriler dışarı gönderilmez.':'Enhanced NextShield protection for personal data is active. Data is not sent externally.';
   case 'STRICT_UNAVAILABLE':return tr?'Üst düzey NextShield koruması hazır değil. Kişisel veri gönderilemez.':'Enhanced NextShield protection is unavailable. Personal data cannot be sent.';
   case 'VARIES':return tr?'Yedek rotaya geçilirse koruma değişebilir.':'Protection can change if a fallback route is used.';
   case 'UNAVAILABLE':return tr?'NextShield normal koruma hazır değil.':'NextShield standard protection is unavailable.';
   case 'BLOCKED':return tr?'Kısıtlı veri gönderilemez.':'Restricted data cannot be sent.';
   default:return tr?'NextShield koruma bilgisi doğrulanamadı.':'NextShield protection status could not be verified.';
  }
 }
 agentCanSend(){
  const agent=this.selectedAgent();
  return agent?.enabled===true&&this.agentEffectiveClass()!=='RESTRICTED'
    && !['BLOCKED','UNAVAILABLE','STRICT_UNAVAILABLE'].includes(agent.protectionMode??'');
 }
 shieldPolicyLabel(){
  const isTurkish=document.documentElement.lang==='tr';
  if(this.classification==='CONFIDENTIAL')return isTurkish
    ?'NextShield · Sıkı mod: dışarı gönderilmez, sıkı denetimli filtre.'
    :'NextShield · Strict mode: no external routing, strictly controlled filtering.';
  if(this.classification==='INTERNAL')return isTurkish
    ?'NextShield · Normal mod: kurum verileri için standart filtre.'
    :'NextShield · Normal mode: standard filter for institutional data.';
  return isTurkish
    ?'NextShield · Kapalı: herkese açık veri, filtre uygulanmaz.'
    :'NextShield · Off: public data, no filtering applied.';
 }
 connectionSettingsLabel(){return document.documentElement.lang==='tr'?'Bağlantı ayarlarına git':'Go to connection settings';}
 openConnectionSettings(){
  const connectionId=this.selectedProvider()?.connectionId;
  if(connectionId)this.configureConnection.emit(connectionId);
  document.getElementById('nextai-connection-settings')?.scrollIntoView({block:'start'});
 }

 private options(){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};}
 ngOnInit(){
  if(!this.compact()){this.load();return;}
  this.catalogEvents.saved.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(()=>{
   this.agentListRefreshPending=true;this.refreshAgentListIfIdle();
  });
  this.loadAgentNames();
 }
 private refreshAgentListIfIdle(){
  if(this.agentListRefreshPending&&!this.agentsLoading()&&!this.busy()&&!this.messages().length){
   this.agentListRefreshPending=false;this.loadAgentNames();
  }
 }
 loadAgentNames(){
  if(!this.compact()||this.agentsLoading()||this.busy()||this.messages().length)return;
  this.agentsLoading.set(true);this.agentsUnavailable.set(false);
  this.api.get<Record<string,Omit<CompactAgent,'id'>>>('nextai/agents/available',{...this.options(),params:{q:this.agentQuery.trim()}}).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
   next:items=>{
    const names=Object.entries(items??{}).filter(([,agent])=>typeof agent?.name==='string'&&agent.name.trim())
      .map(([id,agent])=>({id,name:agent.name.trim(),enabled:agent.enabled,dataClassification:agent.dataClassification,effectiveDataClassification:agent.effectiveDataClassification,protectionMode:agent.protectionMode}));
    if(!names.some(a=>a.id===this.agentId&&a.enabled))this.agentId='';
    this.agentNames.set(names);this.agentsLoading.set(false);this.refreshAgentListIfIdle();
   },
   error:()=>{this.agentNames.set([]);this.agentsLoading.set(false);this.agentsUnavailable.set(true);this.refreshAgentListIfIdle();}
  });
 }
 rescanModels(){
  if(this.loading()||this.busy())return;
  this.loading.set(true);this.error.set('');
  this.api.post('nextai/discovery/refresh',{},this.options()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
   next:()=>this.load(),
   error:()=>this.load()
  });
 }
 load(){this.loading.set(true);this.error.set('');this.api.get<ChatProvider[]>('nextai/gateway/v1/providers',this.options()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:items=>{this.providers.set(items);if(this.compact()&&this.providerId&&!items.some(p=>p.id===this.providerId&&p.enabled))this.providerId='';this.loading.set(false);},error:()=>{this.loading.set(false);this.error.set(this.t('loadError'));}});}
 clear(){if(this.busy())return;this.copiedIndex.set(-1);this.messages.set([]);this.text='';this.providerId='';this.agentId='';this.classification='CONFIDENTIAL';this.error.set('');this.localTestResult.set('');}
 private sendAgent(){
  if(this.busy()||this.loading()||!this.canSend()||!this.text.trim())return;
  const agent=this.selectedAgent();if(!agent)return;
  const msg:Message={role:'user',text:this.text.trim()};
  const history=[...this.messages(),msg];
  const text=history.length===1?msg.text:'Conversation history and latest request (JSON):\n'+JSON.stringify(history.map(m=>({role:m.role,content:m.text})));
  if(text.length>12000){this.error.set(this.t('limit'));return;}
  this.busy.set(true);this.error.set('');
  this.api.post<ChatResult>('nextai/agents/'+encodeURIComponent(agent.id)+'/generate',agent.effectiveDataClassification?{text}:{text,dataClassification:'CONFIDENTIAL'},this.options())
   .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
    next:result=>{
     this.busy.set(false);
     if(!result.text?.trim()||result.requiresHumanReview!==true||result.verified!==false||!Array.isArray(result.executedActions)||result.executedActions.length){this.error.set(this.t('failed'));return;}
     this.messages.set([...history,{role:'assistant',text:result.text,modelId:result.modelId,requestId:result.requestId}]);this.text='';
    },
    error:(err:HttpErrorResponse)=>{this.busy.set(false);this.error.set(this.t((err.status===403||err.status===404)?'permission':err.status===429?'busy':err.status===503?'unavailable':'failed'));}
   });
 }
 send(){
  if(this.compact()){this.sendAgent();return;}
  const selected=this.selectedProvider();
  if(this.busy()||this.loading()||!this.canCreate()||!selected||!this.text.trim())return;
  if(!selected.enabled){this.error.set(this.t('unavailable'));return;}
  if(this.classification==='CONFIDENTIAL'&&!selected.local){this.error.set(this.t('localRequired'));return;}
  if(!this.isCompatible(selected)){this.error.set(this.incompatibilityMessage(selected));return;}
  const message:Message={role:'user',text:this.text.trim()};
  const history=[...this.messages(),message];
  const synthetic=this.classification==='PUBLIC'&&this.selectedProvider()?.publicOnly===true&&history.length===1&&message.text===this.t('testPrompt');
  const prompt=synthetic?'7 + 5 sonucunu rakam olarak yaz':'Continue this conversation. Reply in the language of the latest user message. Conversation (JSON):\n'+JSON.stringify(history.map(m=>({role:m.role,content:m.text})));
  // Leave space for the gateway and subscription bridge wrappers; never silently drop history.
  if(prompt.length>12000){this.error.set(this.t('limit'));return;}
  this.busy.set(true);this.error.set('');
  this.api.post<ChatResult>('nextai/gateway/v1/providers/'+encodeURIComponent(this.providerId)+'/generate',{module:'NextAI',purpose:synthetic?'synthetic_integer_check':'chat',dataClassification:this.classification,text:prompt,maxOutputTokens:2048},this.options()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:result=>{
   this.busy.set(false);
   if(!result.text?.trim()||result.requiresHumanReview!==true||result.verified!==false||!Array.isArray(result.executedActions)||result.executedActions.length){this.error.set(this.t('failed'));return;}
   this.messages.set([...history,{role:'assistant',text:result.text,modelId:result.modelId,requestId:result.requestId}]);this.text='';
  },error:(err:HttpErrorResponse)=>{this.busy.set(false);this.error.set(this.t(err.status===403?'permission':err.status===429?'busy':err.status===503?'unavailable':'failed'));}});
 }
}

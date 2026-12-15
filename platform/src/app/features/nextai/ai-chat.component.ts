import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpContext, HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiClient } from '../../core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';

export interface ChatProvider { id:string; name:string; enabled:boolean; local:boolean; }
interface ChatResult { text:string; modelId:string; connectionId:string; requestId:string; requiresHumanReview:boolean; verified:boolean; executedActions:unknown[]; }
interface Message { role:'user'|'assistant'; text:string; modelId?:string; requestId?:string; providerName?:string; local?:boolean; }
@Component({selector:'app-ai-chat',standalone:true,imports:[FormsModule],template:`
<section class="chat" aria-labelledby="chat-heading">
 <header><div><h2 id="chat-heading">{{t('heading')}}</h2><p>{{t('intro')}}</p></div><button type="button" (click)="clear()" [disabled]="busy()||!messages().length">{{t('new')}}</button></header>
 <div class="controls"><label>{{t('provider')}}<select [(ngModel)]="providerId" [disabled]="loading()||busy()||messages().length>0"><option value="">{{t('choose')}}</option>@for(p of providers();track p.id){<option [value]="p.id">{{p.name}} · {{t(p.local?'local':'external')}}</option>}</select></label>
 <label>{{t('classification')}}<select [(ngModel)]="classification" [disabled]="busy()||messages().length>0"><option value="PUBLIC">{{t('public')}}</option><option value="INTERNAL">{{t('internal')}}</option>@if(selectedProvider()?.local){<option value="CONFIDENTIAL">{{t('confidential')}}</option>}</select></label></div>
 <p class="hint">{{t('privacy')}}</p>
 @if(loading()){<p role="status">{{t('loading')}}</p>}
 @if(!loading()&&!providers().length){<p role="status">{{t('emptyProviders')}}</p><button type="button" (click)="load()">{{t('reload')}}</button>}
 @if(!canCreate()){<p role="status">{{t('permission')}}</p>}
 <div class="messages" role="log" [attr.aria-label]="t('history')" aria-live="polite" [attr.aria-busy]="busy()">
 @for(m of messages();track $index){<article [class.user]="m.role==='user'"><strong>{{t(m.role)}}</strong>@if(m.providerName){<div class="meta-badge" [class.external]="!m.local">{{m.providerName}} · {{t(m.local?'scopeInternal':'scopeExternal')}}</div>}<div class="content" dir="auto">{{m.text}}</div>@if(m.modelId){<small>{{m.modelId}} · {{m.requestId}}</small>}</article>}
 @if(!messages().length){<p class="hint">{{t('empty')}}</p>}
 </div>
 @if(busy()){<p role="status">{{t('waiting')}}</p>}
 @if(error()){<p role="alert" class="error">{{error()}}</p>}
 <form (ngSubmit)="send()"><label for="nextai-message">{{t('message')}}</label><textarea id="nextai-message" name="message" [(ngModel)]="text" rows="4" maxlength="10000" [disabled]="busy()" required></textarea><div class="footer"><small>{{t('review')}}</small><button type="submit" [disabled]="busy()||loading()||!text.trim()||!selectedProvider()||!canCreate()">{{t('send')}}</button></div></form>
</section>`,styles:[`
:host{display:block}.chat{border:1px solid var(--border-color,#d1d5db);border-radius:16px;padding:1.5rem;margin-block:1rem 2rem;background:var(--surface-color,#fff)}header,.footer{display:flex;justify-content:space-between;align-items:center;gap:1rem}h2{margin:0}header p,.hint,small{opacity:.75}.controls{display:flex;flex-wrap:wrap;gap:1rem;margin-block:1rem}label{display:block;font-weight:600}select,textarea,button{font:inherit;color:inherit;border:1px solid #9ca3af;border-radius:8px;padding:.65rem;background:var(--surface-color,#fff)}select{display:block;margin-top:.4rem;max-width:100%}textarea{display:block;width:100%;box-sizing:border-box;resize:vertical;margin-block:.5rem}button{cursor:pointer}button:disabled{opacity:.5;cursor:default}.messages{max-height:55vh;overflow:auto;display:flex;flex-direction:column;gap:1rem;padding-block:1rem}article{padding:1rem;border-radius:12px;background:var(--background-color,#f3f4f6);max-width:95%;overflow-wrap:anywhere}.user{border-inline-start:3px solid #2563eb}.content{white-space:pre-wrap;margin-block:.5rem}small{overflow-wrap:anywhere}.error{color:#b91c1c;background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:.75rem 1rem}.meta-badge{display:inline-block;margin-inline-start:.5rem;padding:.15rem .55rem;border-radius:999px;font-size:.82rem;font-weight:600;background:#dcfce7;color:#166534}.meta-badge.external{background:#fef3c7;color:#92400e}@media(max-width:600px){.chat{padding:1rem}header,.footer{align-items:flex-start;flex-direction:column}.controls,select{width:100%}}
`]})
export class AiChatComponent implements OnInit {
 private readonly api=inject(ApiClient);private readonly auth=inject(AuthService);private readonly destroyRef=inject(DestroyRef);
 readonly i18n=inject(I18nService);readonly providers=signal<ChatProvider[]>([]);readonly messages=signal<Message[]>([]);
 readonly loading=signal(false);readonly busy=signal(false);readonly error=signal('');
 providerId='';classification='INTERNAL';text='';
 t(key:string){return this.i18n.translate('ai.chat.'+key);}canCreate(){return this.auth.hasPermission('nextai.create');}
 selectedProvider(){return this.providers().find(p=>p.id===this.providerId);}
 private options(){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};}
 private formatError(key:string,err?:HttpErrorResponse){
  const p=this.selectedProvider();
  const scope=p?`${p.name} · ${this.t(p.local?'scopeInternal':'scopeExternal')}`:'';
  const rawCode=typeof err?.error==='object'&&err?.error?(err.error.error||err.error.code||err.error.detail||''):'';
  const code=rawCode?String(rawCode):(err?.status?`HTTP_${err.status}`:key.toUpperCase());
  const header=[this.t('errorPrefix'),scope,code].filter(Boolean).join(' · ');
  return `${header}: ${this.t(key)}`;
 }
 ngOnInit(){this.load();}
 load(){this.loading.set(true);this.error.set('');this.api.get<ChatProvider[]>('nextai/gateway/v1/providers',this.options()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:items=>{this.providers.set(items.filter(p=>p.enabled));this.loading.set(false);},error:(err:HttpErrorResponse)=>{this.loading.set(false);this.error.set(this.formatError('loadError',err));}});}
 clear(){if(this.busy())return;this.messages.set([]);this.text='';this.error.set('');}
 send(){
  if(this.busy()||this.loading()||!this.canCreate()||!this.selectedProvider()||!this.text.trim())return;
  const provider=this.selectedProvider()!;
  if(this.classification==='CONFIDENTIAL'&&!provider.local){this.error.set(this.formatError('localRequired'));return;}
  const message:Message={role:'user',text:this.text.trim()};
  const history=[...this.messages(),message];
  const prompt='Continue this conversation. Reply in the language of the latest user message. Conversation (JSON):\n'+JSON.stringify(history.map(m=>({role:m.role,content:m.text})));
  // Leave space for the gateway and subscription bridge wrappers; never silently drop history.
  if(prompt.length>12000){this.error.set(this.formatError('limit'));return;}
  this.busy.set(true);this.error.set('');
  this.api.post<ChatResult>('nextai/gateway/v1/providers/'+encodeURIComponent(this.providerId)+'/generate',{module:'NextAI',purpose:'chat',dataClassification:this.classification,text:prompt,maxOutputTokens:2048},this.options()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:result=>{
   this.busy.set(false);
   if(!result.text?.trim()||result.requiresHumanReview!==true||result.verified!==false||!Array.isArray(result.executedActions)||result.executedActions.length){this.error.set(this.formatError('failed'));return;}
   this.messages.set([...history,{role:'assistant',text:result.text,modelId:result.modelId,requestId:result.requestId,providerName:provider.name,local:provider.local}]);this.text='';
  },error:(err:HttpErrorResponse)=>{this.busy.set(false);const key=err.status===403?'permission':err.status===429?'busy':err.status===503?'unavailable':'failed';this.error.set(this.formatError(key,err));}});
 }
}

import { ClipboardActionsComponent } from '../../shared/ui/clipboard-actions.component';
import { AgentCatalogEvents } from './agent-catalog-events.service';
import { HttpContext } from '@angular/common/http';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChangeDetectionStrategy, Component, Input, OnChanges, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { forkJoin } from 'rxjs';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import type { NextRoleUserSummary, NextRoleGroupSummary } from '../nextrole/nextrole.models';
import { I18nService } from '../../core/i18n/i18n.service';
interface Route {id:string;name:string;modelId:string;connectionId:string;enabled:boolean;local:boolean;}
interface Dashboard {providers:number;models:number;connections:number;agents:number;enabledRoutes:number;routes:Route[];generationEnabled:boolean;}
interface Settings {localMaskingEnabled?:boolean;generationEnabled:boolean;externalEnabled:boolean;maxInputCharacters:number;maxOutputTokens:number;}
interface Agent {decisionDeskEnabled?:boolean;name:string;description?:string;instructions:string;routeId:string;fallbackRouteIds?:string[];dataClassification:string;maxOutputTokens:number;enabled:boolean;allowedSubjects?:string[];allowedGroups?:string[];}
type GrantField = 'allowedSubjects' | 'allowedGroups';
type DirectoryChoice = { value: string; label: string };
const SUBJECT_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const GROUP_PATH = /^\/[^/\u0000-\u001f\u007f]+(?:\/[^/\u0000-\u001f\u007f]+)*$/;
interface Event {requestId:string;checkedAt:string;module:string;modelId:string;connectionId:string;success:boolean;fallbackUsed:boolean;latencyMs:number;inputCharacters:number;outputCharacters:number;code:string;}
interface Usage {requests:number;successes:number;failures:number;latencyMs:number;inputCharacters:number;outputCharacters:number;since:string;recent:Event[];}
interface UsageResponse {usage:Usage;persisted:boolean;billingVerified:boolean;scope:string;}
interface Result {text:string;modelId:string;connectionId:string;requestId:string;fallbackUsed?:boolean;requiresHumanReview:boolean;verified:boolean;executedActions:unknown[];}
@Component({selector:'app-ai-workspace',standalone:true,imports:[FormsModule,DatePipe,DecimalPipe,ClipboardActionsComponent],changeDetection:ChangeDetectionStrategy.Eager,
template:`
<section [attr.aria-label]="t(section)">
 <div class="toolbar"><h3>{{t(section)}}</h3><button type="button" [disabled]="loading()||busy()" (click)="load()">{{t('refresh')}}</button></div>
 @if(error()){<p role="alert" class="error">{{error()}}</p>}
 @if(notice()){<p role="status">{{notice()}}</p>}
 @if(loading()){<p role="status">{{t('loading')}}</p>} @else {
 @if(section==='Dashboard'&&dashboard();as d){
  <div class="metrics">@for(key of countKeys;track key){<article><span>{{t(key)}}</span><strong>{{count(d,key)}}</strong></article>}</div>
  <p>{{d.generationEnabled?t('generationActive'):t('generationPaused')}}</p><p>{{t('readinessHint')}}</p>
  <div class="table-wrap"><table><thead><tr><th>{{t('route')}}</th><th>{{t('model')}}</th><th>{{t('connection')}}</th><th>{{t('status')}}</th></tr></thead><tbody>
  @for(r of d.routes;track r.id){<tr [class.route-working]="r.enabled" [class.route-pale]="!r.enabled"><td>{{r.name}}<small>{{r.id}}</small></td><td>{{r.modelId}}</td><td>{{r.connectionId}}<small>{{r.local?t('local'):t('external')}}</small></td><td><span class="route-badge">{{r.enabled?t('ready'):t('unavailable')}}</span></td></tr>}
  @empty{<tr><td colspan="4">{{t('empty')}}</td></tr>}</tbody></table></div>
 }
 @if(section==='Usage'&&usage();as u){
  <p>{{t('usageHint')}}</p><p>{{t('since')}} {{u.usage.since|date:'medium'}}</p>
  @if(!u.persisted){<p role="alert" class="error">{{t('persistenceWarning')}}</p>}
  <div class="metrics"><article>{{t('requests')}}<strong>{{u.usage.requests}}</strong></article><article>{{t('successes')}}<strong>{{u.usage.successes}}</strong></article><article>{{t('failures')}}<strong>{{u.usage.failures}}</strong></article><article>{{t('average')}}<strong>{{(u.usage.requests?u.usage.latencyMs/u.usage.requests:0)|number:'1.0-0'}} ms</strong></article><article>{{t('inputCharacters')}}<strong>{{u.usage.inputCharacters}}</strong></article><article>{{t('outputCharacters')}}<strong>{{u.usage.outputCharacters}}</strong></article></div>
  <h4>{{t('recent')}}</h4><div class="table-wrap"><table><thead><tr><th>{{t('time')}}</th><th>{{t('model')}}</th><th>{{t('connection')}}</th><th>{{t('status')}}</th><th>{{t('latency')}}</th></tr></thead><tbody>
  @for(e of u.usage.recent;track e.requestId){<tr><td>{{e.checkedAt|date:'short'}}<small>{{e.module}} · {{e.requestId}}</small></td><td>{{e.modelId}}</td><td>{{e.connectionId}} @if(e.fallbackUsed){<small>{{t('fallback')}}</small>}</td><td>{{e.success?t('success'):t('failed')}}<small>{{e.code}}</small></td><td>{{e.latencyMs}} ms</td></tr>}
  @empty{<tr><td colspan="5">{{t('empty')}}</td></tr>}</tbody></table></div>
 }
 @if(section==='Settings'&&settings){
  <p>{{t('settingsHint')}}</p><p>{{t('externalMaskingMandatory')}}</p><a href="/nextdeveloper/nextai">{{t('apiDocumentation')}}</a>
  <form (ngSubmit)="saveSettings()" #settingsForm="ngForm"><fieldset [disabled]="!canManage()||busy()">
   <label class="check"><input type="checkbox" name="generation" [(ngModel)]="settings.generationEnabled">{{t('generationEnabled')}}</label>
   <label class="check"><input type="checkbox" name="external" [(ngModel)]="settings.externalEnabled">{{t('externalEnabled')}}</label>
   <label class="check"><input type="checkbox" name="localMasking" [(ngModel)]="settings.localMaskingEnabled">{{t('localMaskingEnabled')}}</label>
   <label>{{t('maxInput')}}<input type="number" name="inputLimit" [(ngModel)]="settings.maxInputCharacters" required min="1" max="16000" step="1"></label>
   <label>{{t('maxOutput')}}<input type="number" name="outputLimit" [(ngModel)]="settings.maxOutputTokens" required min="1" max="8192" step="1"></label>
   @if(canManage()){<button type="submit" [disabled]="settingsForm.invalid||busy()">{{t('save')}}</button>}
  </fieldset></form>@if(!canManage()){<p>{{t('manageRequired')}}</p>}
 }
 @if(section==='Agents'){
  <p>{{t('agentsHint')}}</p><div class="columns"><div>
   @for(entry of agentEntries();track entry[0]){<button type="button" class="record" [disabled]="busy()" (click)="selectAgent(entry[0],entry[1])"><strong>{{entry[1].name}}</strong><small>{{entry[0]}} · {{entry[1].routeId}}@if(entry[1].fallbackRouteIds?.length){ (+{{entry[1].fallbackRouteIds?.length}} {{tr()?'yedek':'fallback'}})} · {{entry[1].enabled?t('enabled'):t('disabled')}}</small></button>}
   @empty{<p>{{t('empty')}}</p>}
   @if(canManage()){<button type="button" [disabled]="busy()" (click)="newAgent()">{{t('newAgent')}}</button>}
  </div><div>
   <form (ngSubmit)="saveAgent()" novalidate><fieldset [disabled]="!canManage()||busy()">
    <label>{{t('id')}}<input name="agentId" [(ngModel)]="agentId" [readOnly]="editing" required maxlength="64" placeholder="analyst-ai" [attr.aria-invalid]="agentSubmitted()&&!validAgentId()" aria-describedby="agent-id-help"></label><small id="agent-id-help">{{t('agentIdHint')}}</small>
    <label>{{t('name')}}<input name="agentName" [(ngModel)]="agent.name" required maxlength="100"></label>
    <label>{{tr()?'Ajan açıklaması':'Agent description'}}<textarea name="agentDescription" [(ngModel)]="agent.description" maxlength="320" rows="2" aria-describedby="agent-description-help"></textarea></label>
    <small id="agent-description-help">{{tr()?'İsteğe bağlı. Ajanın ne işe yaradığını kısaca yaz. Bu metin modele talimat olarak gönderilmez.':'Optional. Briefly describe what the agent does. This text is not sent as an instruction.'}}</small>
    <details class="fallbacks" #grants (toggle)="grants.open && loadGroups()">
     <summary>{{tr()?'Ajan yetkilendirmesi':'Agent access'}}</summary>
     <p>{{tr()?'Kişi veya grup yetkisi yeterlidir. İkisi de boşsa ajan kimseye açılmaz.':'A person or a group grant is enough. If both are empty, the agent is not available to anyone.'}}</p>
     @if(!canReadDirectory()){<p role="status">{{directoryError('denied')}}</p>}
     <div class="directory-picker">
      <label for="nextai-user-query">{{tr()?'NextID’den kişi seç':'Select a person from NextID'}}</label>
      <div class="fallback-add">
       <input id="nextai-user-query" name="directoryUserQuery" type="search" maxlength="100" [(ngModel)]="userQuery"
        (ngModelChange)="resetUserLookup()" (keydown.enter)="$event.preventDefault(); searchPeople()"
        [placeholder]="tr()?'Ad veya kullanıcı adı':'Name or username'" [disabled]="!canReadDirectory()">
       <button type="button" [disabled]="!canReadDirectory()||userSearching()||userQuery.trim().length<2" (click)="searchPeople()">{{tr()?'Kişi ara':'Find people'}}</button>
      </div>
      @if(userSearching()){<small role="status">{{tr()?'Kişiler aranıyor…':'Searching for people…'}}</small>}
      @else if(userError() && userError()!=='denied'){<small role="status">{{directoryError(userError())}}</small>}
      @else if(userSearched()&&!people().length){<small role="status">{{tr()?'Kişi bulunamadı.':'No people found.'}}</small>}
      @if(people().length){
       <div class="fallback-add">
        <select name="directoryPerson" [ngModel]="personCandidate" (ngModelChange)="chooseGrant('allowedSubjects',$event)" [attr.aria-label]="tr()?'Bulunan kişiler':'Matching people'">
         <option value="">{{tr()?'Kişi seç…':'Choose a person…'}}</option>
         @for(person of people();track person.value){<option [value]="person.value" [disabled]="agent.allowedSubjects?.includes(person.value)">{{person.label}}</option>}
        </select>
       </div>
      }
      @for(id of agent.allowedSubjects??[];track id){
       <div class="fallback-row"><span>{{personLabel(id)}}</span><button type="button" [attr.aria-label]="(tr()?'Kişiyi kaldır: ':'Remove person: ')+personLabel(id)" (click)="removeGrant('allowedSubjects',id)">{{tr()?'Kaldır':'Remove'}}</button></div>
      }
     </div>
     <div class="directory-picker">
      <label for="nextai-group">{{tr()?'NextID’den grup seç':'Select a group from NextID'}}</label>
      @if(groupLoading()){<small role="status">{{tr()?'Gruplar yükleniyor…':'Loading groups…'}}</small>}
      @if(groupError() && groupError()!=='denied'){<small role="status">{{directoryError(groupError())}}</small><button type="button" (click)="loadGroups()">{{tr()?'Yeniden dene':'Retry'}}</button>}
      @if(groupLoaded()&&!groups().length){<small role="status">{{tr()?'Grup bulunamadı.':'No groups found.'}}</small>}
      <div class="fallback-add">
       <select id="nextai-group" name="directoryGroup" [ngModel]="groupCandidate" (ngModelChange)="chooseGrant('allowedGroups',$event)" [disabled]="!canReadDirectory()||!groups().length">
        <option value="">{{tr()?'Grup seç…':'Choose a group…'}}</option>
        @for(group of groups();track group.value){<option [value]="group.value" [disabled]="agent.allowedGroups?.includes(group.value)">{{group.label}}</option>}
       </select>
      </div>
      @for(path of agent.allowedGroups??[];track path){
       <div class="fallback-row"><span>{{path}}</span><button type="button" [attr.aria-label]="(tr()?'Grubu kaldır: ':'Remove group: ')+path" (click)="removeGrant('allowedGroups',path)">{{tr()?'Kaldır':'Remove'}}</button></div>
      }
     </div>
     @if(grantsChanged()){
      <small role="status">{{tr()?'Erişim değişiklikleri henüz kaydedilmedi.':'Access changes have not been saved.'}}</small>
      @if(canManage()){<button type="button" (click)="saveAgent()" [disabled]="busy()">{{tr()?'Ajanı ve erişimi kaydet':'Save agent and access'}}</button>}
     } @else if(editing){
      <small role="status">{{tr()?'Gösterilen erişim listesi kayıtlıdır.':'The displayed access list is saved.'}}</small>
     }
     @if(agentSubmitted()&&agentValidationErrors().length){
      <small role="alert">{{tr()?'Kaydedilemedi. Aşağıda işaretlenen ajan alanlarını kontrol edin.':'Could not save. Check the agent fields marked below.'}}</small>
     } @else if(error()){<small class="error" role="alert">{{error()}}</small>}
    </details>
      @if(agentId==='support-ai') {<p>{{tr()?'NextSupport bu ajanı kullanır. Sıkı yerel rota seç; yedek rota ekleme.':'NextSupport uses this agent. Select a strict local route and leave fallback routes empty.'}}</p>}
      <label class="check"><input type="checkbox" [(ngModel)]="agent.decisionDeskEnabled" name="decisionDeskEnabled">{{tr()?'Karar Masası’nda göster':'Show in Decision Desk'}}</label>
      <small>{{tr()?'Yalnız yetki verdiğiniz kişiler görür. Veri erişimi için sıkı yerel rota gerekir. Diğer rotalar yalnız açık içerik alır. Yedek rotası olan ajanlar gösterilmez.':'Only granted users see this agent. Data access requires a strict local route. Other routes accept public input only. Agents with fallback routes are not listed.'}}</small>
    <label>{{t('instructions')}}</label><div class="nd-clipboard-field"><textarea class="nd-clipboard-field__input" [attr.aria-label]="t('instructions')" #agentInstructions name="instructions" [(ngModel)]="agent.instructions" required maxlength="2000" rows="6"></textarea><div class="nd-clipboard-field__actions"><nd-clipboard-actions [field]="agentInstructions" [(value)]="agent.instructions" /></div></div>
    <label>{{t('route')}}<select name="route" [(ngModel)]="agent.routeId" (ngModelChange)="pruneFallbacks()" required><option value="">{{t('choose')}}</option>@for(r of routes();track r.id){<option [value]="r.id">{{r.name}} · {{r.enabled?t('ready'):t('unavailable')}}</option>}</select></label>
    <div class="fallbacks">
     <span class="fallback-title">{{tr()?'Yedek yapay zekalar (sırayla — yanıt vermezse diğerine geçer)':'Fallback AIs (in order — switches if unavailable)'}}</span>
     @for(fb of agent.fallbackRouteIds??[];track fb;let idx=$index){
      <div class="fallback-row">
       <span>{{idx+2}}. {{routeLabel(fb)}}</span>
       <div class="fallback-btns">
        <button type="button" [disabled]="idx===0" (click)="moveFallback(idx,-1)">↑</button>
        <button type="button" [disabled]="idx===(agent.fallbackRouteIds?.length??0)-1" (click)="moveFallback(idx,1)">↓</button>
        <button type="button" (click)="removeFallback(idx)">{{tr()?'Kaldır':'Remove'}}</button>
       </div>
      </div>
     } @empty {<small>{{tr()?'Henüz yedek yapay zeka eklenmedi.':'No fallback AIs added yet.'}}</small>}
     @if((agent.fallbackRouteIds?.length??0)<5){
      <div class="fallback-add">
       <select name="fallbackCandidate" [(ngModel)]="fallbackCandidate">
        <option value="">{{tr()?'Yedek yapay zeka seç…':'Select a fallback AI…'}}</option>
        @for(r of availableFallbacks();track r.id){<option [value]="r.id">{{r.name}} · {{r.enabled?t('ready'):t('unavailable')}}</option>}
       </select>
       <button type="button" [disabled]="!fallbackCandidate" (click)="addFallback()">{{tr()?'+ Yedek ekle':'+ Add fallback'}}</button>
      </div>
     }
    </div>
    <label>{{t('classification')}}<select name="classification" [(ngModel)]="agent.dataClassification"><option value="PUBLIC">{{t('public')}}</option><option value="INTERNAL">{{t('internal')}}</option><option value="CONFIDENTIAL">{{t('confidential')}}</option></select></label>
    <label>{{t('maxOutput')}}<input type="number" name="agentOutput" [(ngModel)]="agent.maxOutputTokens" required min="1" max="8192" step="1"></label>
    <label class="check"><input type="checkbox" name="agentEnabled" [(ngModel)]="agent.enabled">{{t('enabled')}}</label>
    @if(agentSubmitted()&&agentValidationErrors().length){<div class="error" role="alert"><p>{{t('agentValidation')}}</p><ul>@for(key of agentValidationErrors();track key){<li>{{t(key)}}</li>}</ul></div>}
    @if(canManage()){<button type="submit" [disabled]="busy()">{{busy()?t('working'):t('save')}}</button>}
    @if(error()){<p class="error" role="alert">{{error()}}</p>}
    @if(notice()){<p role="status">{{notice()}}</p>}
   </fieldset></form>
   @if(!canManage()){<p>{{t('manageRequired')}}</p>}
   @if(editing){<section class="test"><h4>{{t('tryAgent')}}</h4><p>{{t('runHint')}}</p><p>{{t('route')}}: {{savedAgent?.routeId}} · {{savedAgent?.dataClassification}}</p>
    <label>{{t('input')}}</label><div class="nd-clipboard-field"><textarea class="nd-clipboard-field__input" [attr.aria-label]="t('input')" #testInput [(ngModel)]="input" maxlength="12000" rows="4" [disabled]="busy()"></textarea><div class="nd-clipboard-field__actions"><nd-clipboard-actions [field]="testInput" [(value)]="input" [locked]="busy()" /></div></div>
    <button type="button" [disabled]="busy()||!canCreate()||!savedAgent?.enabled||!input.trim()||dirty()" (click)="runAgent()">{{t('run')}}</button>
    @if(dirty()){<p>{{t('saveFirst')}}</p>}
    @if(busy()){<p role="status">{{t('working')}}</p>}
    @if(result();as r){<p class="output">{{r.text}}</p><small>{{r.modelId}} · {{r.connectionId}}@if(r.fallbackUsed){ · {{tr()?'Yedek model kullanıldı':'Fallback used'}}} · {{r.requestId}}</small><p>{{t('review')}}</p>}
   </section>}
  </div></div>
 }
 }
</section>`,styles:[`
.toolbar{display:flex;justify-content:space-between;align-items:center;gap:1rem}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:1rem;margin:1rem 0}.metrics article{padding:1rem;border:1px solid var(--border-color,#ddd);border-radius:8px}.metrics strong{display:block;font-size:1.6rem;margin-top:.4rem}.columns{display:grid;grid-template-columns:1fr 2fr;gap:1.5rem}button{font:inherit;padding:.6rem .9rem;border:1px solid #9ca3af;border-radius:6px;background:var(--surface-color,#fff);color:inherit;cursor:pointer}button:disabled{opacity:.5;cursor:default}.record{display:block;width:100%;text-align:start;margin:.6rem 0}small{display:block;font-size:.875rem;overflow-wrap:anywhere}label{display:flex;flex-direction:column;gap:.4rem;margin:.85rem 0}.check{flex-direction:row;align-items:center}input,textarea,select{font:inherit;padding:.6rem;border:1px solid #9ca3af;border-radius:5px;background:var(--surface-color,#fff);color:inherit;max-width:100%;box-sizing:border-box}textarea{width:100%}fieldset{border:0;padding:0;min-width:0}.table-wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;text-align:start}th,td{padding:.8rem;border-bottom:1px solid var(--border-color,#ddd);text-align:start;vertical-align:top}tr.route-working{color:#14532d;font-weight:650}tr.route-working .route-badge{display:inline-block;padding:.15rem .5rem;border-radius:999px;background:#dcfce7;border:1px solid #15803d;color:#14532d;font-weight:700}tr.route-pale{color:#94a3b8;opacity:.55}tr.route-pale .route-badge{display:inline-block;padding:.15rem .5rem;border-radius:999px;background:#f8fafc;border:1px solid #cbd5e1;color:#94a3b8}.error{color:var(--color-danger,#b91c1c)}.output{white-space:pre-wrap;overflow-wrap:anywhere}.test{margin-top:1.5rem;border-top:1px solid var(--border-color,#ddd)}.fallbacks{margin:.85rem 0;padding:.7rem;border:1px solid var(--border-color,#ddd);border-radius:8px;display:flex;flex-direction:column;gap:.45rem}.fallback-title{font-weight:600;font-size:.9rem}.fallback-row,.fallback-add{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.fallback-row{padding:.35rem .55rem;border:1px solid var(--border-color,#ddd);border-radius:6px}.fallback-btns{display:flex;gap:.3rem}.fallback-btns button{padding:.25rem .5rem;font-size:.82rem}.fallback-add select{flex:1;min-width:180px}.directory-picker{display:grid;gap:.45rem;margin:.6rem 0;min-width:0}.directory-picker label{margin:.2rem 0;font-weight:650}.directory-picker input{flex:1;min-width:min(12rem,100%)}.directory-picker span{overflow-wrap:anywhere}.directory-picker small{margin:.2rem 0}@media(max-width:750px){.columns{grid-template-columns:1fr}}
`]})
export class AiWorkspaceComponent implements OnChanges {
 @Input() section='Dashboard';
 private readonly catalogEvents=inject(AgentCatalogEvents);private readonly destroyRef=inject(DestroyRef);private readonly api=inject(ApiClient);private readonly auth=inject(AuthService);private readonly i18n=inject(I18nService);
 readonly agentSubmitted=signal(false);readonly loading=signal(false);readonly busy=signal(false);readonly error=signal('');readonly notice=signal('');
 readonly dashboard=signal<Dashboard|null>(null);readonly usage=signal<UsageResponse|null>(null);readonly agents=signal<Record<string,Agent>>({});readonly routes=signal<Route[]>([]);readonly result=signal<Result|null>(null);
 readonly countKeys=['providers','models','connections','agents','enabledRoutes'] as const;
 settings:Settings|null=null;agent=this.emptyAgent();agentId='';editing=false;savedAgent:Agent|null=null;input='';fallbackCandidate='';private loadedSection='';
 userQuery='';personCandidate='';groupCandidate='';
 readonly people=signal<DirectoryChoice[]>([]);readonly groups=signal<DirectoryChoice[]>([]);
 readonly userSearching=signal(false);readonly userSearched=signal(false);readonly userError=signal('');
 readonly groupLoading=signal(false);readonly groupLoaded=signal(false);readonly groupError=signal('');
 private personLabels=new Map<string,string>();private userLookupVersion=0;
 private readonly directoryDenied=signal(false);
 t(key:string){if(key==='agentGrantsInvalid')return this.tr()?'Kişi ve grup listelerini kontrol edin. Her listede en fazla 100 kayıt olabilir.':'Check the user IDs and group paths. Each list allows up to 100 entries.';if(key==='agentDescriptionInvalid')return this.tr()?'Ajan açıklaması en fazla 320 karakter olmalı.':'Agent description must be at most 320 characters.';return this.i18n.translate('ai.workspace.'+key);}
 tr(){return this.i18n.language()==='tr';}
 routeLabel(id:string){const r=this.routes().find(x=>x.id===id);return r?r.name:id;}
 availableFallbacks(){const used=new Set([this.agent.routeId,...(this.agent.fallbackRouteIds??[])]);return this.routes().filter(r=>!used.has(r.id));}
 addFallback(){if(!this.fallbackCandidate)return;const list=[...(this.agent.fallbackRouteIds??[])];if(list.length<5&&this.fallbackCandidate!==this.agent.routeId&&!list.includes(this.fallbackCandidate)){list.push(this.fallbackCandidate);this.agent.fallbackRouteIds=list;}this.fallbackCandidate='';}
 removeFallback(idx:number){const list=[...(this.agent.fallbackRouteIds??[])];list.splice(idx,1);this.agent.fallbackRouteIds=list;}
 moveFallback(idx:number,delta:number){const list=[...(this.agent.fallbackRouteIds??[])];const target=idx+delta;if(target<0||target>=list.length)return;[list[idx],list[target]]=[list[target],list[idx]];this.agent.fallbackRouteIds=list;}
 pruneFallbacks(){this.agent.fallbackRouteIds=(this.agent.fallbackRouteIds??[]).filter(id=>id!==this.agent.routeId);}
 canManage(){return this.auth.hasPermission('nextai.manage');}canCreate(){return this.auth.hasPermission('nextai.create');}
 count(d:Dashboard,key:typeof this.countKeys[number]){return d[key];}
 ngOnChanges(){this.newAgent();this.load();}
 load(){if(this.busy())return;this.loading.set(true);this.error.set('');this.notice.set('');this.loadedSection='';const section=this.section;
  const fail=()=>{this.loading.set(false);this.error.set(this.t('loadError'));};
  const done=()=>{this.loading.set(false);this.loadedSection=section;};
  if(section==='Agents'&&!this.canManage()){this.agents.set({});done();return;}
  if(section==='Agents'){forkJoin({agents:this.api.get<Record<string,Agent>>('nextai/agents'),routes:this.api.get<Route[]>('nextai/gateway/v1/providers')}).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:r=>{this.agents.set(r.agents);this.routes.set(r.routes);done();},error:fail});return;}
  this.api.get<Dashboard|UsageResponse|Settings>('nextai/'+section.toLowerCase()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:r=>{if(section==='Dashboard')this.dashboard.set(r as Dashboard);if(section==='Usage')this.usage.set(r as UsageResponse);if(section==='Settings')this.settings={...r as Settings};done();},error:fail});
 }
 agentEntries(){return Object.entries(this.agents());}
 emptyAgent():Agent{return {name:'',description:'',instructions:'',routeId:'',fallbackRouteIds:[],dataClassification:'PUBLIC',maxOutputTokens:2048,enabled:false};}
 newAgent(){this.agentSubmitted.set(false);this.error.set('');this.agentId='';this.editing=false;this.agent=this.emptyAgent();this.userQuery='';this.resetUserLookup();this.groupCandidate='';this.savedAgent=null;this.input='';this.fallbackCandidate='';this.result.set(null);this.notice.set('');}
 selectAgent(id:string,agent:Agent){this.newAgent();this.agentId=id;this.editing=true;const copy={...agent,fallbackRouteIds:[...(agent.fallbackRouteIds??[])]};this.agent=copy;this.savedAgent={...copy,fallbackRouteIds:[...copy.fallbackRouteIds]};}
 canReadDirectory(){return !this.directoryDenied()&&this.canManage()&&this.auth.hasPermission('nextrole.view');}
 private directoryContext(){return new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true);}
 private directoryIssue(status?:number){
  if(status===403){this.directoryDenied.set(true);return 'denied';}
  return status===401?'session':'unavailable';
 }
 directoryError(reason:string){
  if(reason==='session')return this.tr()?'Oturumunuz sona erdi. Yeniden giriş yaptıktan sonra dizini açın.':'Sign in again to open the directory.';
  return reason==='denied'
   ? (this.tr()?'Bu oturumun NextID dizinini okuma yetkisi yok. Yetki tanımlandıktan sonra yeniden giriş yapın.':'This session cannot read the NextID directory. Sign in again after directory access is granted.')
   : (this.tr()?'NextID dizinine ulaşılamadı. Mevcut seçimleriniz korundu.':'Could not reach the NextID directory. Existing selections were kept.');
 }
 resetUserLookup(){this.userLookupVersion++;this.people.set([]);this.personCandidate='';this.userSearching.set(false);this.userSearched.set(false);this.userError.set('');}
 searchPeople(){
  const query=this.userQuery.trim();
  if(!this.canReadDirectory()||this.busy()||this.userSearching()||query.length<2||query.length>100)return;
  this.resetUserLookup();const version=this.userLookupVersion;this.userSearching.set(true);
  this.api.get<NextRoleUserSummary[]>('nextrole/users/search',{params:{query},context:this.directoryContext()}).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
   next:rows=>{
    if(version!==this.userLookupVersion)return;
    const choices=new Map<string,DirectoryChoice>();
    if(Array.isArray(rows))for(const row of rows){
     if(!row||typeof row.id!=='string'||!SUBJECT_ID.test(row.id)||typeof row.username!=='string'||!row.username.trim())continue;
     const name=typeof row.displayName==='string'?row.displayName.trim():'';
     const label=name&&name!==row.username?name+' · '+row.username:row.username;
     choices.set(row.id,{value:row.id,label});
    }
    this.people.set([...choices.values()]);this.userSearching.set(false);this.userSearched.set(true);
   },
   error:(error:{status?:number})=>{if(version!==this.userLookupVersion)return;this.userSearching.set(false);this.userError.set(this.directoryIssue(error?.status));},
  });
 }
 loadGroups(){
  if(!this.canReadDirectory()||this.busy()||this.groupLoading()||this.groupLoaded())return;
  this.groupLoading.set(true);this.groupError.set('');
  this.api.get<NextRoleGroupSummary[]>('nextrole/groups',{context:this.directoryContext()}).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
   next:rows=>{
    const choices=new Map<string,DirectoryChoice>();
    if(Array.isArray(rows))for(const row of rows){
     if(!row||typeof row.path!=='string'||row.path.length>255||!GROUP_PATH.test(row.path))continue;
     choices.set(row.path,{value:row.path,label:row.path});
    }
    this.groups.set([...choices.values()].sort((a,b)=>a.label.localeCompare(b.label)));
    this.groupLoading.set(false);this.groupLoaded.set(true);
   },
   error:(error:{status?:number})=>{this.groupLoading.set(false);this.groupError.set(this.directoryIssue(error?.status));},
  });
 }
 personLabel(id:string){return this.personLabels.get(id)??this.people().find(person=>person.value===id)?.label??id;}
 grantsChanged(){
  const saved=this.savedAgent;
  return (['allowedSubjects','allowedGroups'] as const).some(field=>
   JSON.stringify(this.agent[field]??[])!==JSON.stringify(saved?.[field]??[]));
 }
 chooseGrant(field:GrantField,id:string){
  if(!id)return;
  if(field==='allowedSubjects')this.personCandidate=id;else this.groupCandidate=id;
  this.addGrant(field);
 }
 addGrant(field:GrantField){
  if(!this.canReadDirectory()||this.busy())return;
  const isPerson=field==='allowedSubjects';
  const choice=(isPerson?this.people():this.groups()).find(item=>item.value===(isPerson?this.personCandidate:this.groupCandidate));
  const current=this.agent[field]??[];
  if(!choice||current.length>=100||current.includes(choice.value))return;
  if(isPerson){this.personLabels.set(choice.value,choice.label);this.personCandidate='';}else this.groupCandidate='';
  this.agent[field]=[...current,choice.value];
 }
 removeGrant(field:GrantField,value:string){
  if(!this.canManage()||this.busy())return;
  this.agent[field]=(this.agent[field]??[]).filter(entry=>entry!==value);
 }
 dirty(){return !this.savedAgent||JSON.stringify(this.agent)!==JSON.stringify(this.savedAgent);}
 validAgentId(){return /^[a-z0-9][a-z0-9-]{0,63}$/.test(this.agentId);}
 agentValidationErrors(){const errors:string[]=[];
  if(!this.validAgentId())errors.push('agentIdInvalid');
  if(!this.agent.name.trim()||this.agent.name.length>100)errors.push('agentNameRequired');
  if((this.agent.description?.length??0)>320)errors.push('agentDescriptionInvalid');
  if(!this.agent.instructions.trim()||this.agent.instructions.length>2000)errors.push('agentInstructionsRequired');
  if(!this.routes().some(r=>r.id===this.agent.routeId))errors.push('agentRouteRequired');
  if(!Number.isInteger(this.agent.maxOutputTokens)||this.agent.maxOutputTokens<1||this.agent.maxOutputTokens>8192)errors.push('agentOutputInvalid');
  if((this.agent.allowedSubjects??[]).length>100||(this.agent.allowedGroups??[]).length>100
    ||(this.agent.allowedSubjects??[]).some(v=>!SUBJECT_ID.test(v))
    ||(this.agent.allowedGroups??[]).some(v=>v.length>255||!GROUP_PATH.test(v)))errors.push('agentGrantsInvalid');
  return errors;
 }
 saveAgent(){if(this.busy())return;this.notice.set('');this.error.set('');
  if(!this.canManage()){this.error.set(this.t('manageRequired'));return;}
  if(this.loadedSection!=='Agents'){this.error.set(this.t('loadError'));return;}
  this.agentSubmitted.set(true);if(this.agentValidationErrors().length)return;
  this.busy.set(true);const id=this.agentId;const value={...this.agent,name:this.agent.name.trim(),description:(this.agent.description??'').trim(),instructions:this.agent.instructions.trim()};
  this.api.put<Agent>('nextai/agents/'+encodeURIComponent(id),value).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:a=>{this.agents.update(old=>({...old,[id]:a}));this.savedAgent={...a};this.agent={...a};this.editing=true;this.busy.set(false);this.agentSubmitted.set(false);this.notice.set(this.t('saved'));this.result.set(null);this.catalogEvents.notifySaved();},error:(error:{status?:number;detail?:string})=>{this.busy.set(false);this.error.set(this.t(error.status===403?'manageRequired':error.status===401?'sessionExpired':error.detail==='workspace_write_failed'?'agentStorageError':'saveError'));}});
 }
 saveSettings(){if(!this.canManage()||this.busy()||!this.settings||this.loadedSection!=='Settings')return;this.busy.set(true);this.error.set('');
  this.api.put<Settings>('nextai/settings',{...this.settings}).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:s=>{this.settings={...s};this.busy.set(false);this.notice.set(this.t('saved'));},error:()=>{this.busy.set(false);this.error.set(this.t('saveError'));}});
 }
 runAgent(){if(!this.canCreate()||this.busy()||this.dirty()||!this.savedAgent?.enabled||!this.input.trim()||this.loadedSection!=='Agents')return;this.busy.set(true);this.error.set('');this.notice.set('');this.result.set(null);
  this.api.post<Result>('nextai/agents/'+encodeURIComponent(this.agentId)+'/generate',{text:this.input}).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({next:r=>{this.busy.set(false);if(typeof r.text!=='string'||!r.requiresHumanReview||r.verified!==false||!Array.isArray(r.executedActions)||r.executedActions.length){this.error.set(this.t('runError'));return;}this.result.set(r);},error:()=>{this.busy.set(false);this.error.set(this.t('runError'));}});
 }
}

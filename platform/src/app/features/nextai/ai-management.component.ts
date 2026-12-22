import { AiWorkspaceComponent } from './ai-workspace.component';
import { Component, OnInit, inject, input, signal, ChangeDetectionStrategy } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';

type ProviderType = 'OPENAI'|'GEMINI'|'ANTHROPIC'|'LOCAL';
type Transport = 'API'|'CODEX_CLI'|'GEMINI_CLI'|'LOCAL'|'HYBRID';
interface Provider { name:string; type:ProviderType; enabled:boolean; }
interface Model { name:string; providerId:string; remoteId:string; enabled:boolean; }
interface Connection { name:string; providerId:string; type:Transport; endpoint:string; secretRef:string; enabled:boolean; approved:boolean; primaryConnectionId:string; fallbackConnectionId:string; fallbackModelId:string; }
interface DiscoveryModel {runtime:string;modelId:string;firstSeenAt:string;lastSeenAt:string;detected:boolean}
interface DiscoveryReport {configuredTargets:number;models:DiscoveryModel[]}
interface DiscoveredAi {id:string;name:string;kind:string;runtime:string;endpoint:string;reachable:boolean;apiCapable:boolean;models:string[];note:string}
interface LocalAiScanReport {platform:string;inDocker:boolean;hostBridgeConnected?:boolean;scannedAt:string;items:DiscoveredAi[];inventory:DiscoveryReport}
interface ConnectionPrerequisites {name:string;type:string;state:string;missing:string[]}
interface Health { healthy:boolean; code?:string; latencyMs:number; checkedAt:string; fallbackUsed?:boolean; }
@Component({selector:'app-ai-management',standalone:true,imports:[FormsModule,AiWorkspaceComponent],template:`
<section class="management" aria-labelledby="management-heading">
 <h2 id="management-heading">{{t('heading')}}</h2>
 <p class="management-detail" [hidden]="!detailed()">{{t('intro')}}</p>
 <nav [attr.aria-label]="t('navigation')">@for(item of menus;track item){<button type="button" [disabled]="busy()" [class.selected]="tab()===item" [attr.aria-pressed]="tab()===item" (click)="selectTab(item)">{{label(item)}}</button>}</nav>
 @if(error()){<p role="alert" class="error">{{error()}}</p>}
 @if(notice()){<p role="status">{{notice()}}</p>}
 @if(loading()){<p role="status">{{t('loading')}}</p>} @else {
 @if(tab()==='Dashboard'){
  <section class="control-hub" aria-labelledby="nextai-control-hub">
   <h3 id="nextai-control-hub">{{tr()?'Tek merkezden yapay zekâ yönetimi':'One place to manage your AI'}}</h3>
   <p class="hint management-detail" [hidden]="!detailed()">{{tr()?'Yerel modelleri ve bağladığınız yapay zekâları NextAI’da yönetin. Sohbette kullanılabilir bağlantıyı seçin; modüller için Ajanlar’dan ayrı bir bağlantı tanımlayın.':'Manage local models and connected AI in NextAI. Pick an available connection in Chat; configure a dedicated connection under Agents for each workflow.'}}</p>
   <div class="control-hub-actions">
    <button type="button" (click)="selectTab('Discovery')">{{tr()?'Yerel modelleri bul':'Find local models'}}</button>
    <button type="button" (click)="selectTab('Connections')">{{tr()?'Bağlantıları yönet ve test et':'Manage and test connections'}}</button>
    <button type="button" class="primary" (click)="selectTab('Agents')">{{tr()?'Modül ajanlarını yönet':'Manage module agents'}}</button>
   </div>
   <p class="hint management-detail" [hidden]="!detailed()">{{tr()?'OpenAI, Gemini ve Anthropic için desteklenen API bağlantısını yapılandırın. Codex veya Antigravity gibi masaüstü bağlantıları için uyumlu, yetkili bir köprü gerekir. Bir uygulamanın bilgisayarda kurulu olması tek başına yeterli değildir.':'Set up a supported API connection for OpenAI, Gemini or Anthropic. Desktop connections such as Codex or Antigravity require a compatible authorized bridge. Installing the desktop app alone is not enough.'}}</p>
  </section>
 }
 @if(tab()==='Discovery'){
   <section class="discovery" aria-labelledby="nextai-discovery-title">
    <div class="discovery-heading">
     <h3 id="nextai-discovery-title">{{tr()?'Otomatik model keşfi':'Automatic model discovery'}}</h3>
     <div class="discovery-actions">
      <button type="button" class="primary" [disabled]="scanLoading()" (click)="scanLocalAi()">
       {{scanLoading()?(tr()?'Bilgisayardaki yapay zekalar taranıyor…':'Scanning local AIs…'):(tr()?'Bilgisayardaki Yapay Zekaları Tara':'Scan Local AIs')}}
      </button>
      <button type="button" [disabled]="discoveryLoading()" (click)="loadDiscovery()">{{tr()?'Listeyi yenile':'Refresh list'}}</button>
     </div>
    </div>
    <p class="hint">{{tr()?'İzinli yerel servisler ve çalışma ortamına (macOS, Linux, Windows, Docker) uygun yerel yapay zeka kaynakları taranır. Bulunanlar kendiliğinden etkinleştirilmez.':'Allowlisted runtimes and platform-aware local AI services (macOS, Linux, Windows, Docker) are scanned read-only. Discovered services are never activated automatically.'}}</p>
    @if(scanError()){<p role="alert" class="error">{{tr()?'Yerel yapay zeka taraması tamamlanamadı.':'Local AI scan failed.'}}</p>}
    @if(scanReport(); as scan){
     <div class="scan-results">
      <p class="hint"><strong>{{tr()?'Ortam':'Platform'}}:</strong> {{scan.platform}} · {{scan.inDocker?'Docker':'Host'}} · <time [attr.datetime]="scan.scannedAt">{{scan.scannedAt.slice(0,19).replace('T',' ')}} UTC</time></p>
      @if(scan.inDocker&&!scan.hostBridgeConnected){
       <div class="bridge-warning" role="status">
        <strong>{{tr()?'Host köprüsü açık değil':'Host bridge is not running'}}</strong>
        <p class="hint">{{tr()?'NextAI Docker içinde çalıştığı için bilgisayarındaki CLI ve masaüstü uygulamaları (Claude, Codex, Gemini, Antigravity vb.) taranamadı. Aşağıdaki metni kopyalayıp kullandığın yapay zekaya yapıştırarak köprüyü başlatabilirsin:':'NextAI is running inside Docker, so host CLIs and desktop apps (Claude, Codex, Gemini, Antigravity, etc.) could not be scanned. Copy and paste the prompt below into your AI assistant to start the host bridge:'}}</p>
        <pre class="bridge-prompt">{{hostBridgePrompt()}}</pre>
        <div class="discovery-actions">
         <button type="button" class="primary" (click)="copyHostBridgePrompt()">{{bridgePromptCopied()?(tr()?'Kopyalandı ✓':'Copied ✓'):(tr()?'Yapay zekaya yapıştırılacak metni kopyala':'Copy prompt for AI assistant')}}</button>
        </div>
       </div>
      }
      @for(item of scan.items;track item.id){
       <div class="record discovery-row">
        <span class="record-top">
         <strong>{{item.name}}</strong>
         <span class="state" [class.state-working]="item.apiCapable" [class.needs-action]="!item.apiCapable">{{item.apiCapable?(tr()?'API uyumlu':'API capable'):(tr()?'Yerel API yok':'No local API')}}</span>
        </span>
        <span>{{item.runtime}} @if(item.endpoint){ · <code>{{item.endpoint}}</code>} @if(item.models.length){ · {{item.models.join(', ')}}}</span>
        <span class="hint management-detail" [hidden]="!detailed()">{{scanNoteLabel(item.note)}}</span>
        @if(canManage()&&item.kind==='local_http'&&item.endpoint){
         <div><button type="button" (click)="prepareDiscoveredConnection(item)">{{tr()?'Bağlantı olarak hazırla':'Prepare connection'}}</button></div>
        }
       </div>
      } @empty {<p>{{tr()?'Bu bilgisayarda erişilebilir yerel yapay zeka servisi bulunamadı.':'No reachable local AI services were found on this machine.'}}</p>}
     </div>
    }
    @if(discoveryLoading()){<p role="status">{{tr()?'Keşif kayıtları alınıyor…':'Loading discovery records…'}}</p>}
    @if(discoveryError()){<p role="status">{{tr()?'Keşif kayıtları alınamadı.':'Discovery records are unavailable.'}}</p>}
    @if(discoveryReport(); as report){
      <p class="hint">{{report.configuredTargets}} {{tr()?'izinli yerel kaynak':'allowlisted local runtimes'}}</p>
      @for(model of report.models;track model.runtime+'|'+model.modelId){
        <div class="record discovery-row"><strong>{{model.modelId}}</strong>
          <span>{{model.runtime}} · {{model.detected?(tr()?'Keşfedildi':'Discovered'):(tr()?'Önceden bulundu · şu anda doğrulanmadı':'Previously discovered · currently unverified')}} · <time [attr.datetime]="model.lastSeenAt">{{model.lastSeenAt.slice(0,16).replace('T',' ')}} UTC</time></span>
        </div>
      } @empty {<p>{{tr()?'Henüz yerel model bulunmadı.':'No local models have been discovered yet.'}}</p>}
    }
   </section>
 } @else if(!registryMenus.includes(tab())){@for(section of [tab()];track section){<app-ai-workspace [section]="section"/>}} @else {
 <div class="catalog-header">
 <div><h3>{{label(tab())}}</h3>
 @if(tab()==='Connections'){<p class="hint">{{tr()?'Bir bağlantıyı seçerek ayarlarını ve testini açın.':'Select a connection to open its settings and test.'}}</p>}</div>
 @if(canManage()){<button type="button" class="primary" [disabled]="busy()" (click)="startNew()">{{tab()==='Connections'?(tr()?'+ Bağlantı ekle':'+ Add connection'):t('new')}}</button>}
 </div>
 <div class="columns" [class.with-editor]="editorOpen()"><div>
 @if(tab()==='Providers'){
 @for(item of providerEntries();track item[0]){<button class="record" [class.record-working]="providerWorking(item[0],item[1])" [class.record-pale]="!providerWorking(item[0],item[1])" [disabled]="busy()" (click)="editProvider(item[0],item[1])"><strong>{{item[1].name}}</strong><span>{{item[1].type}} · {{providerWorking(item[0],item[1])?t('enabled'):t('disabled')}}</span></button>} @empty{<p>{{t('noProviders')}}</p>}
 }
 @if(tab()==='Models'){
 @for(item of modelEntries();track item[0]){<button class="record" [class.record-working]="modelWorking(item[1])" [class.record-pale]="!modelWorking(item[1])" [disabled]="busy()" (click)="editModel(item[0],item[1])"><strong>{{item[1].name}}</strong><span>{{item[1].remoteId}} · {{modelWorking(item[1])?t('enabled'):t('disabled')}}</span></button>} @empty{<p>{{t('noModels')}}</p>}
 }
 @if(tab()==='Connections'){
 <label class="connection-search">{{tr()?'Bağlantı ara':'Find a connection'}}<input type="search" [(ngModel)]="connectionQuery"></label>
 @for(item of filteredConnections();track item[0]){
 <button type="button" class="record connection-record" [class.record-working]="connectionWorking(item[1])" [class.record-pale]="!connectionWorking(item[1])" [disabled]="busy()" [attr.aria-pressed]="editorOpen()&&editing&&id===item[0]" (click)="editConnection(item[0],item[1])">
  <span class="record-top"><strong>{{item[1].name}}</strong><span class="state" [class.state-working]="connectionWorking(item[1])" [class.needs-action]="!connectionWorking(item[1])">{{connectionStatus(item[1])}}</span></span>
  <span>{{transportLabel(item[1].type)}} @if(connectionMissing(item[1]);as missing){@if(missing.length){ · {{prerequisiteLabels(missing)}}}}</span>
 </button>
 } @empty{<p>{{connectionQuery?(tr()?'Eşleşen bağlantı yok.':'No matching connections.'):t('noConnections')}}</p>}
 }
 </div>
 @if(canManage()&&editorOpen()){
 <div class="editor-panel">
 <div class="catalog-header"><h3>{{editing?(tab()==='Connections'?connection.name:tab()==='Providers'?provider.name:model.name):t('new')}}</h3>
 <button type="button" [disabled]="busy()" (click)="reset()">{{tr()?'Kapat':'Close'}}</button></div>
 @if(tab()==='Connections'&&!editing){
 <div class="connection-types" [attr.aria-label]="tr()?'Bağlantı türü':'Connection type'">
 @for(type of quickTransports;track type){<button type="button" [class.selected]="connection.type===type" [attr.aria-pressed]="connection.type===type" (click)="chooseTransport(type)">{{transportLabel(type)}}</button>}
 </div>
 <p class="hint">{{tr()?'Bağlantıyı kaydedin, örnek veriyle test edin, sonra etkinleştirin.':'Save the connection, test it with sample data, then enable it.'}}</p>
 }
 <form (ngSubmit)="save()" #editor="ngForm">
 <label>{{t('id')}}<input name="id" [(ngModel)]="id" required pattern="[a-z0-9][a-z0-9-]{0,63}" [readOnly]="editing" maxlength="64"></label>
 @if(tab()==='Providers'){
 <label>{{t('name')}}<input name="name" [(ngModel)]="provider.name" required maxlength="100"></label>
 <label>{{t('providerType')}}<select name="providerType" [(ngModel)]="provider.type">@for(type of providerTypes;track type){<option [value]="type">{{type}}</option>}</select></label>
 <label class="check"><input type="checkbox" name="enabled" [(ngModel)]="provider.enabled">{{t('enabled')}}</label>
 }
 @if(tab()==='Models'){
 <label>{{t('name')}}<input name="name" [(ngModel)]="model.name" required maxlength="100"></label>
 <label>{{t('provider')}}<select name="providerId" [(ngModel)]="model.providerId" required><option value="">{{t('choose')}}</option>@for(item of providerEntries();track item[0]){<option [value]="item[0]">{{item[1].name}}</option>}</select></label>
 <label>{{t('remoteId')}}<input name="remoteId" [(ngModel)]="model.remoteId" required maxlength="150" pattern="[a-zA-Z0-9][a-zA-Z0-9._:/-]{0,149}"></label>
 <label class="check"><input type="checkbox" name="enabled" [(ngModel)]="model.enabled">{{t('enabled')}}</label>
 }
 @if(tab()==='Connections'){
 <label>{{t('name')}}<input name="name" [(ngModel)]="connection.name" (ngModelChange)="suggestId($event)" required maxlength="100"></label>
 <label>{{t('provider')}}<select name="providerId" [(ngModel)]="connection.providerId" (ngModelChange)="setEndpoint()" required><option value="">{{t('choose')}}</option>@for(item of providerEntries();track item[0]){<option [value]="item[0]">{{item[1].name}}</option>}</select></label>
 <label>{{t('transport')}}<select name="type" [(ngModel)]="connection.type" (ngModelChange)="setEndpoint()">@for(type of transports;track type){<option [value]="type">{{type}}</option>}</select></label>
 @if(connection.type==='API'||connection.type==='LOCAL'){
 <label>{{t('endpoint')}}<input name="endpoint" [(ngModel)]="connection.endpoint" required maxlength="300"></label>
 }
 @if(connection.type!=='LOCAL'&&connection.type!=='HYBRID'){
 <label>{{t('secret')}}<input name="secretRef" [(ngModel)]="connection.secretRef" required pattern="NEXTAI_SECRET_[A-Z0-9_]{1,80}" placeholder="NEXTAI_SECRET_OPENAI"></label>
 <p class="hint">{{t('secretHint')}}</p>
 }
 @if(connection.type==='HYBRID'){
 <label>{{t('primary')}}<select name="primary" [(ngModel)]="connection.primaryConnectionId" required><option value="">{{t('choose')}}</option>@for(item of leafConnections();track item[0]){<option [value]="item[0]">{{item[1].name}}</option>}</select></label>
 <label>{{t('fallback')}}<select name="fallback" [(ngModel)]="connection.fallbackConnectionId" required><option value="">{{t('choose')}}</option>@for(item of leafConnections();track item[0]){<option [value]="item[0]">{{item[1].name}}</option>}</select></label>
 <label>{{t('fallbackModel')}}<select name="fallbackModel" [(ngModel)]="connection.fallbackModelId" required><option value="">{{t('choose')}}</option>@for(item of modelEntries();track item[0]){<option [value]="item[0]">{{item[1].name}}</option>}</select></label>
 }
 <label class="check"><input type="checkbox" name="enabled" [(ngModel)]="connection.enabled">{{t('enabled')}}</label>
 <label class="check"><input type="checkbox" name="approved" [(ngModel)]="connection.approved">{{t('approve')}}</label>
 }
 <button type="submit" [disabled]="editor.invalid||busy()">{{busy()?t('busy'):t('save')}}</button>
 </form>
 @if(tab()==='Connections'&&editing){
 <div class="test"><h3>{{t('testHeading')}}</h3><p>{{t('testHint')}}</p>
 <label>{{t('testModel')}}<select [(ngModel)]="testModel"><option value="">{{t('choose')}}</option>@for(item of connectionModels();track item[0]){<option [value]="item[0]">{{item[1].name}}</option>}</select></label>
 <button type="button" [disabled]="!testModel||busy()" (click)="test()">{{t('test')}}</button>
 @if(health();as h){<p role="status">{{h.healthy?t('healthy'):t('unhealthy')}} {{h.code||''}} @if(h.fallbackUsed){· {{t('fallbackUsed')}}}<span class="management-detail" [hidden]="!detailed()"> · {{h.latencyMs}} ms · <time [attr.datetime]="h.checkedAt">{{h.checkedAt}}</time></span></p>}
 </div>}
 </div>
 } @else if(!canManage()){<p>{{t('permission')}}</p>}
 </div>}}
</section>`,changeDetection: ChangeDetectionStrategy.Eager,
styles:[`
.management-detail[hidden]{display:none!important}
.management{padding:1.5rem;border:1px solid var(--border-color,#ddd);border-radius:12px}nav{display:flex;gap:.5rem;flex-wrap:wrap;margin:1rem 0}button{padding:.6rem .85rem;cursor:pointer;border:1px solid #9ca3af;border-radius:6px;background:var(--surface-color,#fff);color:inherit}button:disabled{cursor:default;opacity:.5}.selected{border-color:#2563eb;background:#dbeafe;color:#172554}small{display:block;font-size:.65rem}.columns{display:grid;grid-template-columns:1fr 1fr;gap:2rem}label{display:flex;flex-direction:column;gap:.3rem;margin:.8rem 0}input,select{font:inherit;padding:.6rem;border:1px solid #9ca3af;border-radius:5px;max-width:100%;background:var(--surface-color,#fff);color:inherit}.check{flex-direction:row;align-items:center}.record{display:flex;flex-direction:column;text-align:start;width:100%;margin:.6rem 0;gap:.25rem}.hint,.record span{font-size:.85rem}.error{color:#b91c1c}
.catalog-header,.record-top{display:flex;align-items:center;justify-content:space-between;gap:.65rem;flex-wrap:wrap}
.catalog-header h3,.catalog-header p{margin:0}.catalog-header{margin-block:.75rem}
.primary{background:#087477;color:#fff;border-color:#087477;font-weight:650}
.columns:not(.with-editor){grid-template-columns:minmax(0,1fr)}.columns.with-editor{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1rem}
.editor-panel{min-width:0;padding:.8rem;border:1px solid var(--nd-border,#ccc);border-radius:.6rem}
.connection-types{display:flex;gap:.4rem;flex-wrap:wrap}
.control-hub{padding:1rem;border:1px solid var(--nd-border,#ccc);border-radius:.6rem;margin:.8rem 0}
.control-hub h3{margin:0}.control-hub p:last-child{margin-bottom:0}.control-hub-actions{display:flex;flex-wrap:wrap;gap:.5rem}

.connection-record{padding:.72rem .9rem}.connection-record[aria-pressed=true]{outline:2px solid #0c7779;outline-offset:1px}.record-top{width:100%}
.state{border:1px solid currentColor;border-radius:999px;padding:.12rem .42rem;font-weight:600}.state.state-working{color:#14532d;background:#dcfce7;border-color:#15803d}.state.needs-action{color:#94a3b8;background:#f8fafc;border-color:#cbd5e1}
.record.record-working{color:#14532d;background:#f0fdf4;border-color:#15803d;font-weight:650}
.record.record-pale{color:#94a3b8;background:#f8fafc;border-color:#e2e8f0;opacity:.56}
.connection-search input{max-width:24rem;width:100%}
@media(max-width:750px){.columns.with-editor{grid-template-columns:minmax(0,1fr)}}
.discovery-heading{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap}.discovery-actions{display:flex;gap:.5rem;flex-wrap:wrap}.scan-results{margin:.75rem 0 1.25rem;padding-bottom:.75rem;border-bottom:1px solid var(--nd-border,#ccc)}.bridge-warning{margin:.65rem 0 .9rem;padding:.85rem 1rem;border:1px solid #d97706;border-radius:.6rem;background:#fffbeb;color:#78350f}.bridge-warning p{margin:.35rem 0 .55rem}.bridge-prompt{margin:.45rem 0 .65rem;padding:.65rem;border:1px solid #fcd34d;border-radius:.45rem;background:#fff;color:#1f2937;font-size:.82rem;white-space:pre-wrap;overflow-wrap:anywhere;user-select:all}.discovery-row{border:1px solid var(--nd-border,#ccc);border-radius:.45rem;padding:.65rem;overflow-wrap:anywhere}.test{margin-top:1.5rem;border-top:1px solid #ddd}@media(max-width:750px){.columns{grid-template-columns:1fr}}
`]})
export class AiManagementComponent implements OnInit {
 readonly detailed=input(true);
 readonly i18n=inject(I18nService);t(key:string){return this.i18n.translate('ai.management.'+key);}
 private readonly api=inject(ApiClient);private readonly auth=inject(AuthService);
 readonly menus=['Dashboard','Discovery','Providers','Models','Connections','Agents','Usage','Settings'];readonly activeMenus=this.menus;readonly registryMenus=['Providers','Models','Connections'];
 readonly quickTransports:Transport[]=['LOCAL','CODEX_CLI','GEMINI_CLI','API'];
 readonly editorOpen=signal(false);connectionQuery='';private suggestedId='';
 startNew(){this.reset();this.editorOpen.set(true);}
 chooseTransport(type:Transport){
  this.connection.type=type;this.connection.providerId='';this.connection.endpoint='';this.connection.secretRef='';
  const providerType=type==='LOCAL'?'LOCAL':type==='CODEX_CLI'?'OPENAI':type==='GEMINI_CLI'?'GEMINI':null;
  const match=providerType?this.providerEntries().find(([,p])=>p.type===providerType):undefined;
  if(match){this.connection.providerId=match[0];this.setEndpoint();}
 }
 transportLabel(type:Transport){const tr=this.tr();return {LOCAL:tr?'Yerel model':'Local model',CODEX_CLI:'Codex CLI',GEMINI_CLI:'Gemini CLI',API:tr?'Uzak API':'Remote API',HYBRID:tr?'Karma':'Hybrid'}[type];}
 connectionWorking(connection:Connection){return connection.enabled&&connection.approved&&this.connectionMissing(connection).length===0;}
 providerWorking(providerId:string,provider:Provider){return provider.enabled&&this.connectionEntries().some(([,c])=>c.providerId===providerId&&this.connectionWorking(c));}
 modelWorking(model:Model){const p=this.providers()[model.providerId];return model.enabled&&!!p&&this.providerWorking(model.providerId,p);}
 connectionMissing(connection:Connection){return this.prerequisites().find(row=>row.name===connection.name&&row.type===connection.type)?.missing??[];}
 connectionStatus(connection:Connection){
  if(this.connectionMissing(connection).length)return this.tr()?'İşlem gerekli':'Action needed';
  if(!connection.approved)return this.t('pending');
  return connection.enabled?this.t('enabled'):this.t('disabled');
 }
 filteredConnections(){const q=this.connectionQuery.trim().toLocaleLowerCase();return this.connectionEntries().filter(([,c])=>!q||c.name.toLocaleLowerCase().includes(q)||this.transportLabel(c.type).toLocaleLowerCase().includes(q));}
 connectionModels(){return this.modelEntries().filter(([,m])=>m.providerId===this.connection.providerId&&m.enabled);}
 suggestId(name:string){
  if(this.editing||(this.id&&this.id!==this.suggestedId))return;
  const base=name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,58);
  let id=base;for(let n=2;id&&Object.hasOwn(this.connections(),id);n++)id=base+'-'+n;
  this.suggestedId=id;this.id=id;
 }
 readonly providerTypes:ProviderType[]=['OPENAI','GEMINI','ANTHROPIC','LOCAL'];readonly transports:Transport[]=['API','CODEX_CLI','GEMINI_CLI','LOCAL','HYBRID'];
 readonly tab=signal('Dashboard');readonly loading=signal(true);readonly busy=signal(false);readonly error=signal('');readonly notice=signal('');readonly health=signal<Health|null>(null);
 readonly prerequisites=signal<ConnectionPrerequisites[]>([]);
 prerequisiteLabels(missing:readonly string[]):string {
  const tr=this.tr();
  const labels:Record<string,string>={
   API_KEY:tr?'API anahtarı':'API key',
   DESKTOP_BRIDGE:tr?'Masaüstü köprüsü':'Desktop bridge',
   NEXTSHIELD_SERVICE:tr?'NextShield servis bağlantısı':'NextShield service connection',
   APPROVAL:tr?'Bağlantı onayı':'Connection approval',
   ENABLE:tr?'Bağlantıyı etkinleştirme':'Enable connection'
  };
  return missing.map(item=>labels[item]).filter(Boolean).join(' · ');
 }
 loadPrerequisites(){
  this.api.get<ConnectionPrerequisites[]>('nextai/discovery/connections').subscribe({
   next:items=>this.prerequisites.set(Array.isArray(items)?items:[]),
   error:()=>this.prerequisites.set([])
  });
 }
 readonly discoveryReport=signal<DiscoveryReport|null>(null);
 readonly discoveryLoading=signal(false);
 readonly discoveryError=signal(false);
 readonly scanReport=signal<LocalAiScanReport|null>(null);
 readonly scanLoading=signal(false);
 readonly scanError=signal(false);
 readonly bridgePromptCopied=signal(false);
 tr(){return this.i18n.language()==='tr';}
 hostBridgePrompt():string{
  if(this.tr()){
   return 'Bilgisayarımda NextAI Docker konteyneri çalışıyor ancak host köprüsü (port 8110) açık olmadığı için kurulu yapay zekalar (Claude, Codex, Gemini vb.) bulunamıyor. Lütfen işletim sistemime uygun olarak NextAI host köprüsünü başlat:\n- macOS / Linux: nextai/workers/start-host-bridge.sh dosyasını çalıştır.\n- Windows (PowerShell): nextai\\workers\\start-host-bridge.ps1 dosyasını çalıştır.\nKöprü başladıktan sonra port 8110 dinlendiğini doğrula.';
  }
  return 'My NextAI Docker container is running, but the host bridge (port 8110) is not running so local AIs (Claude, Codex, Gemini, etc.) cannot be discovered. Please start the NextAI host bridge for my operating system:\n- macOS / Linux: run nextai/workers/start-host-bridge.sh\n- Windows (PowerShell): run nextai\\workers\\start-host-bridge.ps1\nAfter starting it, verify that port 8110 is listening.';
 }
 copyHostBridgePrompt(){
  const text=this.hostBridgePrompt();
  if(typeof navigator!=='undefined'&&navigator.clipboard?.writeText){
   void navigator.clipboard.writeText(text).then(()=>this.bridgePromptCopied.set(true)).catch(()=>this.bridgePromptCopied.set(false));
  }
 }
 scanNoteLabel(note:string):string{
  const tr=this.tr();
  const labels:Record<string,string>={
   allowlisted_runtime_online:tr?'NextAI izinli yerel servisi çevrim içi.':'NextAI allowlisted local runtime is online.',
   ready_to_register:tr?'Yerel HTTP AI servisi bulundu; bağlantı olarak eklenebilir (onay gerektirir).':'Local HTTP AI service detected; ready to register (requires approval).',
   cli_detected_via_host_bridge:tr?'Host köprüsü üzerinden yerel CLI bulundu.':'Local CLI detected via host bridge.',
   cli_detected_native:tr?'Bilgisayarda yerel CLI bulundu; çalıştırmak için host köprüsü gerekir.':'Local CLI detected on host; requires host bridge to execute.',
   cli_detected_info_only:tr?'Yerel CLI kurulu (yalnızca bilgi amaçlı).':'Local CLI installed (info only).',
   desktop_app_no_local_api:tr?'Masaüstü uygulaması kurulu ancak yerel API sunmuyor; Claude Code CLI veya API anahtarı kullanın.':'Desktop app is installed but does not expose a local API; use a CLI bridge or API key.'
  };
  return labels[note]??note;
 }
 scanLocalAi(){
  if(this.scanLoading())return;
  this.scanLoading.set(true);this.scanError.set(false);
  this.api.post<LocalAiScanReport>('nextai/discovery/scan',{}).subscribe({
   next:report=>{this.scanReport.set(report);if(report.inventory)this.discoveryReport.set(report.inventory);this.scanLoading.set(false);},
   error:()=>{this.scanError.set(true);this.scanLoading.set(false);}
  });
 }
 prepareDiscoveredConnection(item:DiscoveredAi){
  if(!this.canManage())return;
  this.selectTab('Connections');
  this.startNew();
  this.chooseTransport('LOCAL');
  this.connection.name=item.name;
  this.connection.endpoint=item.endpoint;
  this.suggestId(item.name);
 }
 loadDiscovery(){
  if(this.discoveryLoading())return;
  this.discoveryLoading.set(true);this.discoveryError.set(false);
  this.api.get<DiscoveryReport>('nextai/discovery').subscribe({
   next:report=>{this.discoveryReport.set(report);this.discoveryLoading.set(false);},
   error:()=>{this.discoveryReport.set(null);this.discoveryError.set(true);this.discoveryLoading.set(false);}
  });
 }
 readonly providers=signal<Record<string,Provider>>({});readonly models=signal<Record<string,Model>>({});readonly connections=signal<Record<string,Connection>>({});
 private pendingConnection = '';
 id='';editing=false;testModel='';provider:Provider={name:'',type:'OPENAI',enabled:true};model:Model={name:'',providerId:'',remoteId:'',enabled:true};connection=this.emptyConnection();
 ngOnInit(){this.load();}canManage(){return this.auth.hasPermission('nextai.manage');}
 providerEntries(){return Object.entries(this.providers());}modelEntries(){return Object.entries(this.models());}connectionEntries(){return Object.entries(this.connections());}leafConnections(){return this.connectionEntries().filter(([id,c])=>c.type!=='HYBRID'&&id!==this.id);}
 label(item:string){return item==='Discovery'?(this.tr()?'Keşif':'Discovery'):this.i18n.translate('ai.workspace.'+item);}
 selectTab(tab:string){if(this.busy()||!this.menus.includes(tab))return;this.tab.set(tab);this.reset();this.connectionQuery='';if(tab==='Discovery')this.loadDiscovery();if(tab==='Connections')this.loadPrerequisites();}
 openConnection(id:string){
  if(this.busy()||!id)return;
  this.selectTab('Connections');
  this.pendingConnection=id;
  if(!this.applyPendingConnection()&&!this.loading())this.load();
 }
 private applyPendingConnection():boolean{
  const id=this.pendingConnection;
  const connection=this.connections()[id];
  if(!id||!connection||this.tab()!=='Connections')return false;
  this.pendingConnection='';
  this.editConnection(id,connection);
  const model=this.connectionModels()[0];
  if(model)this.testModel=model[0];
  return true;
 }

 emptyConnection():Connection{return {name:'',providerId:'',type:'API',endpoint:'',secretRef:'',enabled:false,approved:false,primaryConnectionId:'',fallbackConnectionId:'',fallbackModelId:''};}
 reset(){this.editorOpen.set(false);this.suggestedId='';this.id='';this.editing=false;this.provider={name:'',type:'OPENAI',enabled:true};this.model={name:'',providerId:'',remoteId:'',enabled:true};this.connection=this.emptyConnection();this.health.set(null);this.testModel='';this.error.set('');this.notice.set('');}
 editProvider(id:string,p:Provider){this.reset();this.id=id;this.editorOpen.set(true);this.editing=true;this.provider={...p};}editModel(id:string,m:Model){this.reset();this.id=id;this.editorOpen.set(true);this.editing=true;this.model={...m};}editConnection(id:string,c:Connection){this.reset();this.id=id;this.editorOpen.set(true);this.editing=true;this.connection={...c};}
 setEndpoint(){const p=this.providers()[this.connection.providerId];this.connection.endpoint=p?({OPENAI:'https://api.openai.com/v1/chat/completions',GEMINI:'https://generativelanguage.googleapis.com/v1beta',ANTHROPIC:'https://api.anthropic.com/v1/messages',LOCAL:'http://127.0.0.1:11434/api/chat'}[p.type]):'';}
 private load(){this.loading.set(true);forkJoin({providers:this.api.get<Record<string,Provider>>('nextai/registry/providers'),models:this.api.get<Record<string,Model>>('nextai/models'),connections:this.api.get<Record<string,Connection>>('nextai/connections')}).subscribe({next:r=>{this.providers.set(r.providers);this.models.set(r.models);this.connections.set(r.connections);this.loading.set(false);this.applyPendingConnection();},error:()=>{this.error.set(this.t('loadError'));this.loading.set(false);}});}
 save(){if(!this.canManage()||this.busy()||!this.registryMenus.includes(this.tab()))return;this.busy.set(true);this.error.set('');const path=this.tab()==='Providers'?'registry/providers':this.tab().toLowerCase();const value=this.tab()==='Providers'?this.provider:this.tab()==='Models'?this.model:this.connection;
 this.api.put('nextai/'+path+'/'+encodeURIComponent(this.id),value).subscribe({next:()=>{this.busy.set(false);this.editing=true;this.notice.set(this.t('saved'));this.load();if(this.tab()==='Connections')this.loadPrerequisites();},error:()=>{this.busy.set(false);this.error.set(this.t('saveError'));}});}
 test(){if(!this.canManage()||this.busy())return;this.busy.set(true);this.health.set(null);this.api.post<Health>('nextai/connections/'+encodeURIComponent(this.id)+'/test',{modelId:this.testModel}).subscribe({next:h=>{this.health.set(h);this.busy.set(false);},error:()=>{this.busy.set(false);this.error.set(this.t('testError'));}});}
}


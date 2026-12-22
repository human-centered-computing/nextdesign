import { StatusPanelComponent } from '../../shared/ui/status-panel.component';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NextVoiceService, RoutingUnit } from '../nextvoice/nextvoice.service';
import { filterRoutingTargets, routingPath } from '../nextvoice/unit-search';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FeedbackQrLibrary, SavedQr } from './feedback-qr-library.service';
import { makeFeedbackQrPoster } from './feedback-qr-poster';
import { ClipboardActionsComponent } from '../../shared/ui/clipboard-actions.component';
import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ViewEncapsulation, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { feedbackQrLink, FeedbackQrPreset, isLocalQrHost, QR_FEEDBACK_KINDS, validateFeedbackQr } from '../nextvoice/feedback-qr';

@Component({
 selector:'app-nextvoicecenter-feedback-qr',standalone:true,imports:[StatusPanelComponent, FormsModule,RouterLink,ClipboardActionsComponent],
 changeDetection:ChangeDetectionStrategy.OnPush,encapsulation:ViewEncapsulation.None,
 styleUrls:['../../shared/ui/search-action-row.css'],
 template:`
 <section class="voice-qr-workspace" aria-labelledby="voice-qr-heading">
  <header class="nd-card qr-top"><div><p class="qr-kicker">NEXTVOICECENTER</p><h1 id="voice-qr-heading">{{readyMode?text('Hazır Karekodlar','Ready QR codes'):text('Karekod Tasarımı','QR code design')}}</h1>
   <p>{{readyMode?text('Kaydedilmiş PDF’leri seçin, önizleyin veya indirin.','Select, preview, or download saved PDFs.'):text('Formun hangi alanlarının hazır geleceğini belirleyin.','Choose which fields are prefilled.')}}</p></div>
   <a class="nd-btn nd-btn--ghost" routerLink="/nextvoicecenter">{{text('Kayıt kuyruğuna dön','Back to case queue')}}</a></header>
  @if(readyMode){
   <div class="qr-layout">
    <section class="nd-card"><h2>{{text('Kaydedilenler','Saved posters')}}</h2>
     <button class="nd-btn nd-btn--ghost" type="button" (click)="load(page())" [disabled]="busy()">{{text('Yenile','Refresh')}}</button>
     @if(listError()){<nd-status-panel kind="error">{{listError()}}</nd-status-panel>}
     @else if(!rows().length&&!busy()){<p>{{text('Henüz kaydedilmiş karekod yok.','No saved QR codes yet.')}}</p>}
     <ul class="qr-library">@for(row of rows();track row.id){
      <li><button type="button" class="nd-btn nd-btn--soft" [attr.aria-pressed]="preview()?.id===row.id" (click)="open(row)" [disabled]="busy()">{{row.preset.topic||text('Genel geri bildirim','General feedback')}}<small>{{row.preset.place}} · {{date(row.createdAt)}}</small></button></li>
     }</ul>
     @if(page()>0||hasNext()){<div class="qr-actions"><button type="button" class="nd-btn nd-btn--ghost" (click)="load(page()-1)" [disabled]="busy()||page()===0">{{text('Önceki','Previous')}}</button><span>{{page()+1}}</span><button type="button" class="nd-btn nd-btn--ghost" (click)="load(page()+1)" [disabled]="busy()||!hasNext()">{{text('Sonraki','Next')}}</button></div>}
    </section>
    <section class="nd-card"><h2>{{text('PDF önizleme','PDF preview')}}</h2>
     @if(error()){<nd-status-panel kind="error">{{error()}}</nd-status-panel>}
     @if(preview();as file){
      <iframe class="qr-pdf" [src]="file.src" [title]="text('Karekod PDF önizlemesi','QR code PDF preview')"></iframe>
      <div class="qr-actions"><a class="nd-btn nd-btn--primary" [href]="file.url" [download]="file.name">{{text('PDF indir','Download PDF')}}</a>
       @if(file.link){<a class="nd-btn nd-btn--ghost" [href]="file.link" target="_blank" rel="noopener">{{text('Formu aç','Open form')}}</a>}</div>
      @if(file.link){<p class="qr-visible-link"><strong>{{text('Açılacak adres:','Destination address:')}}</strong> <a [href]="file.link" target="_blank" rel="noopener">{{file.link}}</a></p>}
     }@else if(!error()){<p role="status">{{busy()?text('Yükleniyor…','Loading…'):text('Önizlemek için bir kayıt seçin.','Select a saved poster to preview it.')}}</p>}
    </section>
   </div>
  }@else{
  <div class="qr-layout">
   <section class="nd-card"><h2>{{text('Karekodu hazırla','Set up your QR code')}}</h2>
    <form (ngSubmit)="generate()" #form="ngForm">
     <label for="qr-kind">{{text('Geri bildirim türü (isteğe bağlı)','Feedback type (optional)')}}</label><select id="qr-kind" name="kind" [ngModel]="kind" (ngModelChange)="kind=$event;invalidate()" [disabled]="busy()">
       <option value="">{{text('Dolduran kişi seçsin','Let the person choose')}}</option>
       @for(item of kinds;track item){<option [value]="item">{{i18n.translate('voice.kind.'+item)}}</option>}
     </select>
     <label for="qr-topic">{{text('Herkese açık konu (isteğe bağlı)','Public topic (optional)')}}</label><input id="qr-topic" name="topic" [ngModel]="topic" (ngModelChange)="topic=$event;invalidate()" maxlength="72" [disabled]="busy()" [placeholder]="text('Örn. Asansör arızası','E.g. Elevator malfunction')" />
     <label for="qr-place">{{text('Konum (isteğe bağlı)','Location (optional)')}}</label><input id="qr-place" name="place" [ngModel]="place" (ngModelChange)="place=$event;invalidate()" maxlength="48" [disabled]="busy()" [placeholder]="text('Örn. A Blok, giriş katı','E.g. Building A, ground floor')" />
     <label for="qr-unit-search">{{text('Kurum birimi veya program ara','Find a unit or programme')}}</label>
     <div class="nd-search-action-row">
      <input id="qr-unit-search" type="search" name="unitQuery" [ngModel]="unitQuery" (ngModelChange)="unitQuery=$event" (keydown.enter)="$event.preventDefault()" maxlength="100"
       [disabled]="busy()||unitsLoading()||unitsError()||!availableTargets().length" [placeholder]="text('Birim, program veya üst birim','Unit, programme, or parent unit')" />
      <button type="button" class="nd-btn nd-btn--soft nd-search-action-button" (click)="unitQuery=''" [disabled]="busy()||unitsLoading()||unitsError()||!unitQuery.trim()">{{text('Tümünü göster','Show all')}}</button>
     </div>
     @if(unitsLoading()){<nd-status-panel id="qr-unit-state" kind="loading">{{text('Birimler NextOrg’dan alınıyor…','Fetching units from NextOrg…')}}</nd-status-panel>}
     @else if(unitsError()){<nd-status-panel id="qr-unit-state" kind="warning" [summary]="text('NextOrg birimleri alınamadı.','NextOrg units could not be loaded.')">{{text('Birim araması şu anda kullanılamıyor. İlk hedefi dolduran kişiye bırakabilir veya merkez havuzunu seçebilirsiniz.','Unit search is currently unavailable. You can let the person choose the destination or select the central pool.')}}</nd-status-panel>}
     @else if(!availableTargets().length){<nd-status-panel id="qr-unit-state" kind="empty">{{text('Seçilebilir NextOrg birimi bulunamadı.','No selectable NextOrg units found.')}}</nd-status-panel>}
     @else if(unitQuery.trim()&&!matchingTargets().length){<nd-status-panel id="qr-unit-state" kind="empty">{{text('Aramanızla eşleşen birim yok.','No units match your search.')}}</nd-status-panel>}
     <label for="qr-target">{{text('İlk gönderim hedefi (isteğe bağlı)','Initial destination (optional)')}}</label>
     <select id="qr-target" [attr.aria-describedby]="unitsLoading()||unitsError()||!availableTargets().length||!matchingTargets().length ? 'qr-unit-state' : null" name="target" [ngModel]="target" (ngModelChange)="target=$event;invalidate()" [disabled]="busy()">
      <option value="">{{text('Dolduran kişi seçsin','Let the person choose')}}</option>
      <option value="@central">{{i18n.translate('voice.centralPool')}}</option>
      @for(unit of targetList();track unit.id){<option [value]="unit.id">{{unitLabel(unit)}}</option>}
     </select>
     @if(canLinkProject){
       <label for="qr-project-search">{{text('Proje ara','Search projects')}}</label>
       <div class="nd-search-action-row">
        <input id="qr-project-search" type="search" name="projectQuery" [(ngModel)]="projectQuery" (keydown.enter)="$event.preventDefault();searchProjects()" maxlength="100" [disabled]="busy()"/>
        <button type="button" class="nd-btn nd-btn--soft nd-search-action-button" (click)="searchProjects()" [disabled]="busy()||projectLoading()||projectQuery.trim().length<2">{{text('Ara','Search')}}</button>
       </div>
       @if(projectLoading()){<p role="status">{{text('Projeler aranıyor…','Searching projects…')}}</p>}
       @if(projectError()){<p role="alert">{{text('Projeler alınamadı. Proje seçmeden devam edebilirsiniz.','Projects could not be loaded. You can continue without selecting one.')}}</p>}
       @if(projectSearched()&&!projectLoading()&&!projectError()&&!projects().length){<p role="status">{{text('Eşleşen proje yok.','No matching projects.')}}</p>}
       <label for="qr-project">{{text('Otomatik bağlanacak proje (isteğe bağlı)','Automatically linked project (optional)')}}</label>
       <select id="qr-project" name="project" [ngModel]="projectId" (ngModelChange)="chooseProject($event)" [disabled]="busy()">
        <option value="">{{text('Projeye bağlama','Do not link to a project')}}</option>
        @for(project of projectOptions();track project.id){<option [value]="project.id">{{project.title}}</option>}
       </select>
       <p>{{text('Bu karekoddan gönderilen yeni bildirimler seçilen projeyle ilişkilendirilir. Proje adı karekodda görünmez.','New feedback from this QR code is linked to the selected project. The project name does not appear on the QR code.')}}</p>
     }
     <label for="qr-text">{{text('Hazır metin (isteğe bağlı)','Prepared text (optional)')}}</label>
     <div class="nd-clipboard-field"><textarea #qrText id="qr-text" class="nd-clipboard-field__input" name="preparedText" [ngModel]="preparedText" (ngModelChange)="preparedText=$event;invalidate()" rows="4" maxlength="250" [disabled]="busy()"></textarea><div class="nd-clipboard-field__actions"><nd-clipboard-actions [field]="qrText" [value]="preparedText" (valueChange)="preparedText=$event;invalidate()" [locked]="busy()" /></div></div>
     <p>{{preparedText.length}} / 250</p>
     <p>{{text('Giriş yapıp karekodu açan kişiler hazır bilgileri görür. Kişisel bilgi, kayıt numarası ya da özel adres yazmayın.','Signed-in users who open the QR form can see the prepared details. Do not enter personal details, record numbers, or private addresses.')}}</p>
     <button type="submit" class="nd-btn nd-btn--primary" [disabled]="form.invalid||busy()">{{busy()?text('Hazırlanıyor…','Preparing…'):text('Karekod oluştur','Create QR code')}}</button>
     @if(error()){<nd-status-panel kind="error">{{error()}}</nd-status-panel>}
    </form>
   </section>
   <section class="nd-card" aria-labelledby="qr-preview"><h2 id="qr-preview">{{text('Önizleme','Preview')}}</h2>
    @if(result();as qr){
      <div class="voice-qr-poster"><img [src]="qr.image" width="1000" height="1360" [alt]="qr.title" /></div>
      <div class="qr-actions">
       <button type="button" class="nd-btn nd-btn--primary" (click)="save()" [disabled]="busy()||saved()||!canSave">{{text('PDF ve formu kaydet','Save PDF and form')}}</button>
       @if(saved()){<a class="nd-btn nd-btn--soft" routerLink="/nextvoicecenter/hazir-karekodlar">{{text('Hazır Karekodlara git','Go to Ready QR codes')}}</a>}
      </div>
      @if(saved()){<nd-status-panel kind="success">{{text('PDF NextStorage’da, form NextVoice’ta kaydedildi.','PDF saved to NextStorage and form saved to NextVoice.')}}</nd-status-panel>}
      @else if(!canSave){<p role="status">{{text('PDF kaydetmek için NextStorage okuma ve oluşturma yetkisi gerekir.','Saving a PDF requires NextStorage view and create access.')}}</p>}
      @else{<p>{{text('Karekodu kullanmadan önce kaydedin.','Save this poster before using the QR code.')}}</p>}
      @if(local){<nd-status-panel kind="warning" [live]="false">{{text('Bu karekod localhost’a gider; başka telefon veya bilgisayarda çalışmaz. Cihazlar arası kullanım için karekodu erişilebilir HTTPS ortamında oluşturun.','This QR points to localhost and does not work on another device. For cross-device use, generate it on a reachable HTTPS deployment.')}}</nd-status-panel>}
      <p class="qr-visible-link"><strong>{{text('Açılacak adres:','Destination address:')}}</strong> @if(saved()){<a [href]="qr.url" target="_blank" rel="noopener">{{qr.url}}</a>}@else{<code>{{qr.url}}</code>}</p>
    } @else {<p>{{text('Önizleme, karekodu hazırladığınızda burada görünür.','Your QR code preview appears here after you generate it.')}}</p>}
    <p>{{text('Karekod mevcut kayıtları açmaz. Gönderim için NextID gerekir. İlk kayıt ve kabul akışı bu ekranla etkinleşmez.','The QR does not open existing reports. NextID is required to submit. This screen does not enable new-account onboarding or acceptance.')}}</p>
   </section>
  </div>
  }
 </section>`,
 styles:[`
 .voice-qr-workspace{display:grid;gap:1rem}.voice-qr-workspace .nd-card{min-inline-size:0;padding:clamp(1rem,3vw,1.6rem)}
 .voice-qr-workspace .qr-kicker{font-size:.75rem;font-weight:750;letter-spacing:.09em;color:var(--nd-primary,#176a67)}
 .voice-qr-workspace h1,.voice-qr-workspace h2{margin-block:.15rem .75rem}
 .voice-qr-workspace .qr-top,.voice-qr-workspace .qr-actions{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.7rem}
 .voice-qr-workspace .qr-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:1rem}
 .voice-qr-workspace label{display:block;font-weight:700;margin-block:.75rem .25rem}
 .voice-qr-workspace input,.voice-qr-workspace select{inline-size:100%;font:inherit;padding:.65rem;border:1px solid var(--nd-border,#9ca3af);border-radius:.45rem;background:var(--nd-surface,Canvas);color:inherit}
 .voice-qr-workspace .voice-qr-poster{padding:1rem;margin-block:.8rem;background:#fff;color:#102226;border:1px solid #c8d4d2;border-radius:.6rem;text-align:center;overflow-wrap:anywhere}
 .voice-qr-workspace .voice-qr-poster img{display:block;max-inline-size:100%;inline-size:min(22rem,100%);margin-inline:auto;block-size:auto}
 .voice-qr-workspace .qr-pdf{inline-size:100%;block-size:clamp(20rem,65vh,46rem);border:1px solid var(--nd-border,#9ca3af);margin-block:.5rem}
 .voice-qr-workspace .qr-library{list-style:none;padding:0}.voice-qr-workspace .qr-library li{margin-block:.5rem}
 .voice-qr-workspace .qr-library button{width:100%;display:grid;text-align:start;justify-content:start}
 .voice-qr-workspace .qr-library small{font-weight:normal}
 .voice-qr-workspace .qr-visible-link{overflow-wrap:anywhere;font-size:.85rem}
 @media(max-width:720px){.voice-qr-workspace .qr-layout{grid-template-columns:minmax(0,1fr)}}

 `],
})
export class NextVoiceCenterFeedbackQrComponent {
 private readonly doc=inject(DOCUMENT);
 private readonly library=inject(FeedbackQrLibrary);
 private readonly voice=inject(NextVoiceService);
 private readonly destroy=inject(DestroyRef);
 private readonly auth=inject(AuthService);
 private readonly sanitizer=inject(DomSanitizer);
 private readonly abort=new AbortController();
 readonly i18n=inject(I18nService);
 readonly readyMode=inject(ActivatedRoute).snapshot.data['qrLibrary']===true;
 readonly kinds=QR_FEEDBACK_KINDS;
 kind:FeedbackQrPreset['kind']='';topic='';place='';preparedText='';target='';unitQuery='';
 projectQuery='';projectId='';private selectedProject:{id:string;title:string}|null=null;
 readonly projects=signal<{id:string;title:string}[]>([]);readonly projectSearched=signal(false);
 readonly projectLoading=signal(false);readonly projectError=signal(false);
 get canLinkProject(){return ['nextvoice.center.projects','nextproject.view','nextproject.update'].every(name=>this.auth.hasPermission(name));}
 projectOptions(){const rows=this.projects();return this.selectedProject&&!rows.some(row=>row.id===this.selectedProject?.id)?[this.selectedProject,...rows]:rows;}
 chooseProject(id:string){this.selectedProject=this.projectOptions().find(row=>row.id===id)??null;this.projectId=this.selectedProject?.id??'';this.invalidate();}
 async searchProjects(){
  if(!this.canLinkProject||this.projectLoading()||this.projectQuery.trim().length<2)return;
  this.projectSearched.set(true);this.projectError.set(false);this.projectLoading.set(true);this.projects.set([]);
  try{const rows=await this.library.projects(this.projectQuery.trim(),this.abort.signal);if(!this.abort.signal.aborted)this.projects.set(rows);}
  catch{if(!this.abort.signal.aborted)this.projectError.set(true);}
  finally{if(!this.abort.signal.aborted)this.projectLoading.set(false);}
 }
 readonly units=signal<RoutingUnit[]>([]);readonly unitsError=signal(false);readonly unitsLoading=signal(false);
 readonly busy=signal(false);readonly error=signal('');readonly listError=signal('');
 readonly rows=signal<SavedQr[]>([]);readonly page=signal(0);readonly hasNext=signal(false);readonly saved=signal(false);
 readonly preview=signal<{id:string;src:SafeResourceUrl;url:string;name:string;link:string|null}|null>(null);
 readonly result=signal<{id:string;image:string;url:string;pdf:Blob;title:string;preset:FeedbackQrPreset}|null>(null);
 readonly local=isLocalQrHost(this.doc.location.hostname);
 get canSave(){return this.auth.hasPermission('nextstorage.view')&&this.auth.hasPermission('nextstorage.create');}
 constructor(){
  this.destroy.onDestroy(()=>{this.abort.abort();this.clearPreview();});
  if(this.readyMode)void this.load();
  else this.loadUnits();
 }
 loadUnits(){
  if(this.unitsLoading())return;
  this.unitsLoading.set(true);this.unitsError.set(false);
  this.voice.units().pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.unitsLoading.set(false))).subscribe({
   next:r=>this.units.set(r.units),error:()=>this.unitsError.set(true)
  });
 }
 availableTargets(){return filterRoutingTargets(this.units(),'');}
 matchingTargets(){return filterRoutingTargets(this.units(),this.unitQuery);}
 targetList(){return filterRoutingTargets(this.units(),this.unitQuery,this.target);}
 unitLabel(unit:RoutingUnit){return routingPath(unit,this.units());}
 text(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
 date(iso:string){return new Intl.DateTimeFormat(this.i18n.locale(),{dateStyle:'medium',timeStyle:'short'}).format(new Date(iso));}
 invalidate(){this.result.set(null);this.saved.set(false);this.error.set('');}
 private clearPreview(){const file=this.preview();if(file)URL.revokeObjectURL(file.url);this.preview.set(null);}
 async generate(){
  if(this.busy())return;
  this.invalidate();
  const preset=validateFeedbackQr({kind:this.kind,topic:this.topic,place:this.place,target:this.target,text:this.preparedText,...(this.canLinkProject&&this.projectId?{projectId:this.projectId}:{})});
  const id=crypto.randomUUID();
  const url=feedbackQrLink(this.doc.location.origin,id);
  if(!url||!preset){this.error.set(this.text('Konu, konum veya hazır metin geçersiz. Bağlantı için HTTPS veya yerel adres gerekir.','The topic, location, or prepared text is invalid. A link requires HTTPS or a local address.'));return;}
  this.busy.set(true);
  try{
   const poster=await makeFeedbackQrPoster(this.doc,url,preset,this.i18n.language()==='tr');
   if(!this.abort.signal.aborted)this.result.set({id,url,preset,...poster});
  }catch(cause){console.warn('NextVoice QR poster:',cause instanceof Error?cause.message:'unknown');this.error.set(this.text('Karekod PDF’i hazırlanamadı.','Could not prepare the QR PDF.'));}
  finally{this.busy.set(false);}
 }
 async save(){
  const result=this.result();
  if(!result||this.busy()||this.saved()||!this.canSave)return;
  this.busy.set(true);this.error.set('');
  try{
   await this.library.save(result.id,result.preset,result.pdf,this.abort.signal);
   if(!this.abort.signal.aborted)this.saved.set(true);
  }catch{if(!this.abort.signal.aborted)this.error.set(this.text('Kaydedilemedi. NextVoice ve NextStorage bağlantısını kontrol edip aynı taslakla yeniden deneyin.','Could not save. Check NextVoice and NextStorage and retry this draft.'));}
  finally{this.busy.set(false);}
 }
 async load(page=0){
  if(this.busy()||page<0)return;
  this.busy.set(true);this.listError.set('');this.error.set('');this.clearPreview();this.rows.set([]);this.hasNext.set(false);
  try{
   const data=await this.library.list(page,this.abort.signal);
   if(!this.abort.signal.aborted){this.rows.set(data.items);this.page.set(page);this.hasNext.set(data.hasNext);}
  }catch{if(!this.abort.signal.aborted)this.listError.set(this.text('Kayıtlı karekodlar yüklenemedi.','Could not load saved QR codes.'));}
  finally{this.busy.set(false);}
 }
 async open(row:SavedQr){
  if(this.busy())return;
  this.busy.set(true);this.error.set('');this.clearPreview();
  try{
   const pdf=await this.library.file(row,this.abort.signal);
   if(this.abort.signal.aborted)return;
   const url=URL.createObjectURL(pdf);
   this.preview.set({id:row.id,url,src:this.sanitizer.bypassSecurityTrustResourceUrl(url),name:'NextVoice-QR-'+row.id.slice(0,8)+'.pdf',link:feedbackQrLink(this.doc.location.origin,row.id)});
  }catch{if(!this.abort.signal.aborted)this.error.set(this.text('PDF NextStorage’dan açılamadı.','Could not open the PDF from NextStorage.'));}
  finally{this.busy.set(false);}
 }
}

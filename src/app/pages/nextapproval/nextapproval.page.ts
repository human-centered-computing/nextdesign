import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, distinctUntilChanged } from 'rxjs';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { InfoNotePanelComponent } from '@platform/shared/ui/info-note-panel.component';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { AuthService } from '@platform/core/auth/auth.service';
import { DocumentPicker, StoredDocumentChoice } from '../../nextdesign/documents/document-picker.component';
import { isStoredDocumentRef } from '../../nextdesign/documents/document-reference-drag';
import { ApprovalDraft, ApprovalDraftService } from './approval-draft.service';

type SigningQueue={total:number;items:Request[]};
type Step = {position:number;assignee:string;method:'INTERNAL'|'ESIGN';state:string;decidedAt?:string;reason?:string;displayName?:string};
type StoredPdf = {objectId:string;version:string;name:string;state:string;mediaType:string;size:number;createdAt?:number};
type AssigneeChoice = {username:string;displayName:string};
type Preparation = {id:string;requestId:string;digest:string;expiresAt:string;state:'PREPARED'};
type Request = {id:string;title:string;mode:'SERIAL'|'PARALLEL';digest:string;status:string;steps:Step[]};
@Component({
  selector:'nd-nextapproval', standalone:true, imports:[RouterLink,DatePipe,DocumentPicker,InfoNotePanelComponent], changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
  <main>
    @if(!toolsDraft()&&!queueOnly()){<header><p>NEXTLIFE / ONAY</p><h1>NextApprove</h1><p>PDF sürümüne bağlı sıralı ve paralel onay.</p>
      <nav aria-label="NextApprove menüsü" class="queue-actions">
        <a routerLink="/nextapproval" fragment="approval-records">Onay kayıtları</a>
        <a routerLink="/nextapproval" [queryParams]="{view:'esign-setup'}" fragment="approval-signing-setup"
           [attr.aria-current]="signingSetup()?'page':null">Kart tanımlama</a>
      </nav>
    </header>}
    @if (feedback()) { <p class="success" role="status">{{feedback()}}</p> }
    @if (error()) { <p class="notice" role="alert">{{error()}}</p> }
    @if(queueOnly()){
      <section aria-label="İmza bekleyen belgeler">
        <header class="queue-header">
          <div><h2>İmza bekleyenler</h2><p role="status">{{queueTotal()===null?(error()?'İmza kuyruğu alınamadı.':'İmza kuyruğu yükleniyor…'):queueTotal()===0?'İmzanı bekleyen belge yok.':queueTotal()+' belge imzanı bekliyor.'}}</p></div>
          <button type="button" (click)="reloadQueue()" [disabled]="busy()||!subject()">Yenile</button>
        </header>
        @if(records().length){
          <label>İmzalanacak belge
            <select [disabled]="busy()" (change)="chooseQueued($event)" [value]="queueSelectedId()">
              <option value="">Belge seç</option>
              @for(r of records();track r.id){<option [value]="r.id" [selected]="queueSelectedId()===r.id">{{r.title}}</option>}
            </select>
          </label>
          @if((queueTotal() ?? 0)>50){
            <nav aria-label="İmza kuyruğu sayfaları">
              <button type="button" [disabled]="busy()||queueOffset()===0" (click)="pageQueue(-50)">Önceki</button>
              <button type="button" [disabled]="busy()||queueOffset()+50>=(queueTotal() ?? 0)" (click)="pageQueue(50)">Sonraki</button>
            </nav>
          }
        }
        @if(queueSelected();as r){
          <article class="queue-detail">
            <h3>{{r.title}}</h3><p>{{r.mode==='SERIAL'?'Sıralı onay':'Paralel onay'}} · Nitelikli e-imza</p>
            <div class="queue-actions">
              <button type="button" (click)="previewQueued(r)" [disabled]="busy()">Belgeyi görüntüle</button>
              <button type="button" (click)="download(r)" [disabled]="busy()">İndir</button>
              <a routerLink="/nextapproval" [queryParams]="{request:r.id}" fragment="approval-records" (click)="queueDetails.emit()">Ayrıntılar</a>
            </div>
            @if(queuePreview();as preview){
              <div class="queue-pdf-surface">
                <div class="queue-pdf-toolbar"><button type="button" (click)="openLargePreview(r,fullPreview)">Tam ekran</button></div>
                <iframe [src]="preview" [title]="r.title" referrerpolicy="no-referrer"></iframe>
              </div>
              <dialog #fullPreview class="queue-full-preview" aria-label="Tam ekran belge önizlemesi" (close)="clearLargePreview()">
                <header class="queue-pdf-toolbar">
                  <div class="queue-actions">
                    <button type="button" (click)="largePage(r,-1)" [disabled]="largeBusy()||largePageIndex()<=1">Önceki sayfa</button>
                    <span>{{largePageIndex()}} / {{largePageCount() || '…'}}</span>
                    <button type="button" (click)="largePage(r,1)" [disabled]="largeBusy()||largePageIndex()>=largePageCount()">Sonraki sayfa</button>
                    <button type="button" (click)="largeFitWidth.update(v=>!v)" [attr.aria-pressed]="largeFitWidth()">{{largeFitWidth()?'Tam sayfaya sığdır':'Genişliğe sığdır'}}</button>
                  </div>
                  <button type="button" (click)="fullPreview.close()">Tam ekrandan çık</button>
                </header>
                <div class="queue-large-page" [class.fit-width]="largeFitWidth()">
                  @if(largeSrc();as src){<img [src]="src" [alt]="r.title+' · sayfa '+largePageIndex()">}
                  @else if(largeError()){<p role="alert">{{largeError()}}</p>}
                  @else{<p role="status">Sayfa açılıyor…</p>}
                </div>
              </dialog>
            }
            <button type="button" (click)="signForApproval(r)"
              [disabled]="busy()||!queuePreview()||!canUseCardBridge||!boundSigningAvailable()">{{cardRequest()===r.id?'Kart onayı bekleniyor…':'İmzala'}}</button>
            @if(!canUseCardBridge||!boundSigningAvailable()){
              <p>Nitelikli e-imza bu hesap veya cihaz için henüz hazır değil.</p>
              <div class="queue-actions">
                <a class="action-link" routerLink="/nextapproval" [queryParams]="{view:'esign-setup',request:r.id}"
                  fragment="approval-signing-setup" (click)="queueDetails.emit()">Kartınızı tanımlayın</a>
              </div>
            }
          </article>
        }
      </section>
    }
    @if(subject() && signingSetup() && !queueOnly() && !toolsDraft()){
      <section id="approval-signing-setup">
        <h2>Kart tanımlama</h2>
        @if(boundSigningAvailable()){
          <p>Bu hesap için sertifika kaydı hazır. İmza sırasında kartını ve yerel imza bileşenini kullan.</p>
        }@else{
          <p>Bu NextID hesabı nitelikli imza için henüz hazır değil.</p>
          <ol [hidden]="!workspaceDetail.detailed()">
            <li>Kart sahibi kendi NextID hesabıyla oturum açmalı.</li>
            <li>Kurum yöneticisi kart sahibinin sertifikasını o hesaba kaydetmeli ve sağlayıcı doğrulamasını etkinleştirmeli.</li>
            <li>Kart okuyucu ve yerel imza bileşeni hazır olunca durumu yeniden kontrol et.</li>
          </ol>
          <p>Bu ekran sertifika kaydetmez. Test için kartı hesabına bağlaman gerekmez. PIN’i yalnız kart sahibi, kendi cihazında açılan imza penceresine girer.</p>
        }
        <button type="button" (click)="refreshSigningSetup()" [disabled]="busy()">Kurulum durumunu kontrol et</button>
        <a routerLink="/nextapproval" [queryParams]="requestedDetailId()?{request:requestedDetailId()}:{}" fragment="approval-records">Onay kayıtlarına dön</a>
      </section>
    }
    @if (subject()&&!queueOnly()&&!signingSetup()) {
      <section [id]="toolsDraft() ? null : 'approval-create'" (dragover)="allowDraftDrop($event)" (drop)="dropDraft($event)">
        <h2>{{ signingIntent() ? (toolsDraft() ? 'İmza isteği' : 'Belgeyi imzaya gönder') : 'Yeni onay isteği' }}</h2>
        @if (signingIntent()) { <p>PDF ve imzacıları seç. Göndermek belgeyi imzalamaz.</p> }
        <div class="approval-mode-help" [hidden]="!workspaceDetail.detailed()">
          <nd-info-note-panel label="Bilgilendirme · Onay akışı">
            <p>İlk adımda sen seçilisin. Başka birini eklemek için NextID dizininde ad veya soyadıyla ara.</p>
            <p>Sıralı akışta bir adım tamamlanınca sıradaki kişi işlem yapabilir. Paralel akışta atanmış kişiler birbirini beklemeden işlem yapabilir.</p>
            <p>İstek seçilen PDF sürümüne bağlıdır. Yeni bir dosya sürümü eski isteğin belgesini değiştirmez.</p>
          </nd-info-note-panel>
        </div>
        @if (!storageAvailable()) {
          <p class="notice">Yeni PDF’ler yalnız NextStorage’a kaydedilir. Bu hesap için depo erişimi henüz hazır değil.</p>
        }
        <form (submit)="create($event)">
          <label>Belge adı <input name="title" required maxlength="140" [value]="draftTitle()" (input)="editDraftTitle($event)"></label>
          @if(storageAvailable()){<p class="drop-hint" [hidden]="!workspaceDetail.detailed()">Bilgisayarından veya NextStorage’dan bir PDF’yi bu forma bırakabilirsin.</p>}
          <fieldset>
            <legend>Belge kaynağı</legend>
            <label><select aria-label="Belge kaynağı" [value]="documentSource()" (change)="changeDocumentSource($event)">
              <option value="upload">Bilgisayardan PDF yükle</option>
              <option value="storage">NextStorage’dan PDF seç</option>
            </select></label>
            @if (documentSource()==='upload') {
              <label>PDF <input #pdfInput name="pdf" type="file" accept=".pdf,application/pdf" [required]="!pickedFile()" (change)="pickDraftFile($event)"></label>
            } @else {
              <nd-document-picker [fieldId]="toolsDraft() ? 'approval-tools-pdf-query' : 'approval-pdf-query'"
                scope="signature" [initialOpen]="!selectedDocument() && !loadingStoredPdfs()" (selected)="chooseStoredPdf($event)"/>
              @if (loadingStoredPdfs()) { <p role="status">Belge sürümü doğrulanıyor…</p> }
              @if (storagePickerError()) { <p class="notice" role="alert">{{storagePickerError()}}</p> }
            }
            @if(selectedFileSummary();as file){
              <ul class="picked-documents" aria-label="Seçilen belge" aria-live="polite" role="list">
                <li><div><strong>{{file.name}}</strong>
                  <small>{{file.mediaType}} · {{(file.size/1024).toFixed(1)}} KiB @if(file.createdAt){ · {{file.createdAt | date:'short'}}}</small>
                </div><span>{{file.source}}</span></li>
              </ul>
            }
          </fieldset>
          <label>Akış <select name="mode"><option value="SERIAL">Sıralı</option><option value="PARALLEL">Paralel</option></select></label>
          @for (i of positions(); track $index) {
            <fieldset><legend>Adım {{i}}</legend>
              <label>Onaylayan
                <select [name]="'who-'+i" [value]="people()[i] || (i===1?'self':'other')" (change)="setPerson(i,$event)">
                  <option value="self">Ben</option><option value="other">Başka kullanıcı</option>
                </select>
              </label>
              @if ((people()[i] || (i===1?'self':'other'))==='other') {
                <label>Ad veya soyad
                  <input type="search" [name]="'query-'+i" maxlength="100" placeholder="En az 3 karakter" [value]="queries()[i] || ''"
                    (input)="editQuery(i,$event)" (keydown.enter)="$event.preventDefault(); search(i)">
                </label>
                <button type="button" (click)="search(i)" [disabled]="busy() || !canSearch(queries()[i] || '')">Ara</button>
                @if (lookups()[i]; as rows) {
                  @if (rows.length) {
                    <label>Arama sonucu <select [name]="'user-'+i" required>
                      <option value="">Kişi seç</option>
                      @for (person of rows; track person.username) {
                        <option [value]="person.username">{{person.displayName}} · {{person.username}}</option>
                      }
                    </select></label>
                  } @else { <p>Eşleşen kişi bulunamadı.</p> }
                }
              }
              <label>İşlem <select name="methods" [value]="signingIntent() ? 'ESIGN' : 'INTERNAL'"><option value="INTERNAL">İç onay</option><option value="ESIGN">Nitelikli e-imza</option></select></label>
            </fieldset>
          }
          <button type="button" (click)="add()" [disabled]="positions().length >= 20">Adım ekle</button>
          <button type="button" (click)="remove()" [disabled]="positions().length === 1">Son adımı kaldır</button>
          <button type="submit" [disabled]="busy() || !storageAvailable() || (documentSource()==='storage' && (!selectedDocument() || loadingStoredPdfs()))">{{ signingIntent() ? 'İmza isteği oluştur' : 'PDF’yi onaya gönder' }}</button>
        </form>
      </section>
      @if (!toolsDraft() && canManageInstitutionSeal()) {
        <section id="approval-institution-seal">
          <h2>Kurum mührü</h2>
          <p>Kurum için seçilen mühür yeni imzalarda kullanılır. Seçim yoksa NextApprove mührü görünür.</p>
          <label>Etiket metni <input [value]="sealLabel()" maxlength="48" (input)="editSealLabel($event)" [disabled]="busy()"></label>
          <label>Kurum mührü (PNG, en fazla 512 KB)
            <input type="file" accept="image/png,.png" (change)="chooseSeal($event)" [disabled]="busy()">
          </label>
          @if (sealImage(); as image) { <img [src]="image" width="88" height="88" alt="Kurum mührü önizlemesi" style="object-fit:contain"> }
          @else { <p>Varsayılan: şeffaf NextApprove mührü</p> }
          <button type="button" (click)="saveInstitutionSeal()" [disabled]="busy() || !sealAsset()">Kurum mührünü kaydet</button>
          <button type="button" (click)="resetInstitutionSeal()" [disabled]="busy() || !sealImage()">Varsayılana dön</button>
        </section>
      }
      @if(!toolsDraft()){<section id="approval-records">
        <h2>Onay kayıtları</h2>
        @if (!records().length) { <p>Görüntüleyebileceğin bir onay kaydı yok.</p> }
        @if(detailError()){<p role="alert">{{detailError()}}</p>}
        @for (r of displayedRecords(); track r.id) {
          <article [class.focused-request]="r.id===requestedDetailId()"><h3>{{r.title}}</h3>
          <p>{{r.mode === 'SERIAL' ? 'Sıralı' : 'Paralel'}} · {{state(r.status)}}</p>
          <button type="button" (click)="download(r)" [disabled]="busy()">Orijinal PDF’yi indir</button>
          <ol>
          @for (s of r.steps; track s.position) {
            <li><p>{{s.assignee===subject() ? 'Ben' : (s.displayName || 'Atanmış kullanıcı')}} · {{s.method === 'INTERNAL' ? 'İç onay' : 'Nitelikli e-imza'}} · {{state(s.state)}}</p>
              @if(s.method==='ESIGN' && s.state==='APPROVED') {
                <button type="button" (click)="downloadBound(r,s)" [disabled]="busy()">İmzalı PDF’yi indir</button>
              }
              @if(s.reason) { <p>{{s.reason}}</p> }
              @if(s.decidedAt) { <p [hidden]="!workspaceDetail.detailed()">İşlem zamanı: {{s.decidedAt}}</p> }
              @if (eligible(r,s)) {
                @if (s.method === 'ESIGN') {
                  @if (localCardPilot) {
                    @if (signedTests()[r.id]; as signed) {
                      <p class="success" role="status">Kartla imzalandı · Test PDF’sinin imzası Mac’te doğrulandı.</p>
                      <p>NextID onayı ayrı bir işlemdir ve bu testte tamamlanmadı.</p>
                      <button type="button" (click)="downloadTest(signed)">İmzalı test PDF’sini indir</button>
                    } @else {
                      <p>Mac kartıyla test imzası. Bu deneme NextID onay kaydını tamamlamaz.</p>
                      <button type="button" (click)="signOnMac(r)" [disabled]="busy()">{{cardRequest()===r.id ? 'Mac’te kart sahibinin onayı bekleniyor…' : 'Kartla test imzala'}}</button>
                    }
                  } @else if (!boundSigningAvailable()) {
                    <p class="notice">Bu hesap için e-imza doğrulaması henüz yapılandırılmadı. Hazırlık onay veya e-imza oluşturmaz.</p>
                  }
                  @if (preparations()[r.id]; as p) {
                    <p>Hazırlık süresi: {{expiry(p.expiresAt)}}. İmza bekleniyor.</p>
                    <button type="button" (click)="download(r,p)" [disabled]="busy()">İmzaya hazırlanan PDF’yi indir</button>
                    <button type="button" (click)="cancelPreparation(r,p)" [disabled]="busy()">Hazırlığı iptal et</button>
                  }
                  <button type="button" (click)="prepare(r)" [disabled]="busy()">PDF’yi e-imzaya hazırla</button>
                }
                @if (s.method==='ESIGN' && canUseCardBridge && boundSigningAvailable()) {
                  <button type="button" (click)="signForApproval(r)" [disabled]="busy()">E-imzala ve onayı tamamla</button>
                }
                <form (submit)="decide($event,r)">
                  @if(s.method === 'INTERNAL') { <button name="action" value="APPROVE" type="submit" [disabled]="busy()">Onayla</button> }
                  <label>Ret gerekçesi <input name="reason" maxlength="700"></label>
                  <button name="action" value="REJECT" type="submit" [disabled]="busy()">Reddet</button>
                </form>
              }
            </li>
          }
          </ol>
          @if(r.status==='APPROVED') { <strong class="success">Onaylandı · Gerekli adımlar tamamlandı</strong> }
          </article>
        }
      </section>}
    }
  </main>`,
  styles:[`
    main{max-width:960px;margin:0 auto;padding:clamp(1rem,4vw,2.5rem);display:grid;gap:1rem}
    header,section,article,fieldset{padding:1rem;border:1px solid color-mix(in srgb,currentColor 24%,transparent);border-radius:1rem;margin:0}
    header p:first-child{font-size:.8rem;letter-spacing:.14em;font-weight:700}
    h1{font-size:clamp(2rem,5vw,3rem);margin:.15em 0}h2,h3{margin:.3rem 0 .6rem}
    section,form,article,label{display:grid;gap:.65rem}fieldset{display:grid;gap:.5rem;min-width:0}p{margin:0}
    select,input,button{font:inherit;padding:.5rem .65rem;border:1px solid color-mix(in srgb,currentColor 43%,transparent);border-radius:.45rem;color:inherit;background:transparent;max-width:100%;min-width:0}
    button{justify-self:start;cursor:pointer}button:disabled{opacity:.5;cursor:default}
    .queue-pdf-surface{display:grid;gap:.45rem;min-width:0}.queue-pdf-toolbar{display:flex;justify-content:flex-end}.queue-pdf-surface:fullscreen{grid-template-rows:auto minmax(0,1fr);background:var(--nd-surface,Canvas);color:var(--nd-text,CanvasText);padding:.5rem;box-sizing:border-box}.queue-pdf-surface:fullscreen iframe{height:100%;min-height:0;box-sizing:border-box}
    .queue-full-preview{position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;box-sizing:border-box;border:0;padding:.5rem;background:var(--nd-surface,Canvas);color:var(--nd-text,CanvasText)}.queue-full-preview[open]{display:grid;grid-template-rows:auto minmax(0,1fr);gap:.45rem}.queue-detail .queue-full-preview header{padding:.25rem;border:0}.queue-detail .queue-full-preview iframe{height:100%;min-height:0;box-sizing:border-box}
    .queue-large-page{min-height:0;overflow:auto;background:#303030;display:grid;place-items:center}.queue-large-page img{display:block;width:100%;height:100%;min-width:0;min-height:0;object-fit:contain}.queue-large-page.fit-width{display:block}.queue-large-page.fit-width img{height:auto;object-fit:initial}.queue-full-preview .queue-pdf-toolbar{justify-content:space-between;gap:.5rem;flex-wrap:wrap}
    .action-link{padding:.5rem .65rem;border:1px solid currentColor;border-radius:.45rem;text-decoration:none;color:inherit}.action-link:hover{text-decoration:underline}
    .queue-header,.queue-actions,nav{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap}.queue-header{justify-content:space-between}.queue-detail iframe{width:100%;height:clamp(300px,60vh,720px);border:1px solid var(--nd-border);border-radius:.5rem}.focused-request{border-color:var(--nd-primary,currentColor)}
    .picked-documents{padding:0;margin:.15rem 0 0;list-style:none}
    .picked-documents li{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem;
      padding:.7rem .9rem;border:1px solid var(--nd-border,currentColor);border-radius:.65rem;background:var(--nd-surface,Canvas)}
    .picked-documents li div{display:grid;gap:.2rem;min-width:0;overflow-wrap:anywhere}
    .picked-documents small,.picked-documents span{color:var(--nd-text-muted,currentColor);font-size:.8rem}
    .picked-documents span{padding:.25rem .55rem;border:1px solid var(--nd-border,currentColor);border-radius:2rem}
    .drop-hint{padding:.7rem;border:1px dashed currentColor;border-radius:.55rem}
    .notice{padding:.65rem;border-left:3px solid #a66b24}.success{padding:.65rem;border-left:3px solid #25835e;background:color-mix(in srgb,#25835e 13%,transparent)}.notice,code{overflow-wrap:anywhere}
  `]
})
export class NextApprovalPage {
  readonly workspaceDetail = inject(WorkspaceDetailService);
  private readonly auth = inject(AuthService);
  private readonly route=inject(ActivatedRoute);
  private readonly routeFragment=toSignal(this.route.fragment,{initialValue:this.route.snapshot.fragment});
  private readonly sourceParams=toSignal(this.route.queryParamMap,{initialValue:this.route.snapshot.queryParamMap});
  private readonly routeSigningIntent=toSignal(this.route.queryParamMap.pipe(
    map(params=>params.get('intent')==='esign'),distinctUntilChanged()),{initialValue:false});
  readonly toolsDraft=input<ApprovalDraft|null>(null);
  readonly queueOnly=input(false);
  readonly queueDetails=output();
  private readonly sanitizer=inject(DomSanitizer);
  readonly queueTotal=signal<number|null>(null);
  readonly queueOffset=signal(0);
  readonly queueSelectedId=signal('');
  readonly queueSelected=computed(()=>this.records().find(r=>r.id===this.queueSelectedId()));
  readonly queuePreview=signal<SafeResourceUrl|null>(null);
  readonly largeSrc=signal<string|null>(null);
  readonly largeBusy=signal(false);
  readonly largeError=signal('');
  readonly largePageIndex=signal(1);
  readonly largePageCount=signal(0);
  readonly largeFitWidth=signal(false);
  private largeGeneration=0;
  private queueBlobUrl:string|null=null;
  private queueDestroyed=false;
  readonly requestedDetailId=computed(()=>this.sourceParams().get('request') ?? '');
  // Embedded Tools forms share the surrounding route, but not its standalone setup view.
  readonly signingSetup=computed(()=>!this.toolsDraft()&&!this.queueOnly()&&
    (this.sourceParams().get('view')==='esign-setup'||this.routeFragment()==='approval-signing-setup'));
  readonly pinnedDetail=signal<Request|null>(null);
  readonly detailError=signal('');
  readonly displayedRecords=computed(()=>{
    const main=this.pinnedDetail();
    return main?[main,...this.records().filter(r=>r.id!==main.id)]:this.records();
  });
  readonly signingIntent=computed(()=>{
    const draft=this.toolsDraft();
    return draft ? !(draft.source==='upload'&&draft.intent==='approval') : this.routeSigningIntent();
  });
  private readonly drafts=inject(ApprovalDraftService);
  readonly pickedFile=signal<File|null>(null);
  private readonly nativePdfInput=viewChild<ElementRef<HTMLInputElement>>('pdfInput');
  readonly draftTitle=signal('');
  readonly submitting=signal(false);
  private titleEdited=false;
  private expectedSelection='';
  private storageSearchAbort?:AbortController;
  readonly subject=signal('');
  readonly records=signal<Request[]>([]);
  readonly error=signal('');
  readonly feedback=signal('');
  readonly busy=signal(false);
  readonly localCardPilot=window.location.origin==='http://nextlife.localhost';
  readonly canUseCardBridge=this.localCardPilot || (window.isSecureContext && window.location.protocol==='https:');
  readonly cardRequest=signal('');
  readonly signedTests=signal<Record<string,Blob>>({});
  readonly canManageInstitutionSeal=signal(false);
  readonly boundSigningAvailable=signal(false);
  readonly storageAvailable=signal(false);
  readonly documentSource=signal<'upload'|'storage'>('upload');
  readonly storedPdfs=signal<StoredPdf[]>([]);
  readonly selectedDocument=signal('');
  readonly selectedFileSummary=computed(()=>{
    if(this.documentSource()==='upload'){
      const file=this.pickedFile();
      return file?{name:file.name,mediaType:'application/pdf',size:file.size,createdAt:null,source:'Bilgisayardan'}:null;
    }
    const key=this.selectedDocument();
    const file=this.storedPdfs().find(row=>row.objectId+':'+row.version===key);
    return file?{...file,source:'NextStorage'}:null;
  });
  readonly loadingStoredPdfs=signal(false);
  readonly storagePickerError=signal('');
  private pickerGeneration=0;
  readonly sealAsset=signal<Blob|null>(null);
  readonly sealLabel=signal('Elektronik imza');
  readonly sealImage=signal('');
  readonly positions=signal([1]);
  readonly people=signal<Record<number,string>>({});
  readonly queries=signal<Record<number,string>>({});
  readonly lookups=signal<Record<number,AssigneeChoice[]>>({});
  readonly preparations=signal<Record<string,Preparation>>({});
  constructor(){
    inject(DestroyRef).onDestroy(()=>{this.queueDestroyed=true;this.clearQueuePreview();this.stopStorageSearch();});
    effect(()=>{
      const id=this.requestedDetailId();
      const allowed=!!this.subject()&&!this.queueOnly()&&!this.toolsDraft();
      if(allowed)untracked(()=>void this.loadDetail(id));
    });
    effect(()=>{
      const params=this.sourceParams();
      const toolsDraft=this.toolsDraft();
      const enabled=this.storageAvailable();
      if(!enabled)return;
      const object=params.get('storageObject'),version=params.get('storageVersion');
      const mode=params.get('source');
      untracked(()=>{
        if(toolsDraft){if(!this.submitting())this.applyDraft(toolsDraft);return;}
        if(mode==='storage'||(object&&version)){
          this.documentSource.set('storage');
          if(object&&version)void this.loadStoredPdfs(object+':'+version);
        }else if(mode==='upload'){
          this.pickerGeneration++;this.loadingStoredPdfs.set(false);
          this.selectedDocument.set('');
          this.documentSource.set('upload');
        }
      });
    });
    void this.run(async ()=>{
    const r=await this.call('/session');
    const session=await r.json() as {subject:string;canManageInstitutionSeal?:boolean;boundSigningAvailable?:boolean;storageAvailable?:boolean};
    this.subject.set(session.subject);
    this.canManageInstitutionSeal.set(Boolean(session.canManageInstitutionSeal));
    this.boundSigningAvailable.set(Boolean(session.boundSigningAvailable));
    this.storageAvailable.set(Boolean(session.storageAvailable));
    if(this.queueOnly())await this.loadQueue();
    else if(!this.toolsDraft()){
      await this.load();
      if(this.canManageInstitutionSeal()) await this.loadInstitutionSeal();
    }
  });}
  private async call(path:string,init:RequestInit={}):Promise<Response>{
    const token=await this.auth.getAccessToken();
    if(!token) throw new Error('NextID oturumu gerekli.');
    const headers=new Headers(init.headers);
    headers.set('Authorization','Bearer '+token);
    const response=await fetch('/api/nextapproval'+path,{...init,headers,credentials:'omit',redirect:'error',cache:'no-store'});
    if(!response.ok) {
      const messages:Record<number,string>={400:'Alanları, PDF’yi veya ret gerekçesini kontrol et.',401:'NextID oturumu veya NextApproval erişim tanımı geçersiz.',403:'Bu işlem için NextApproval yetkin yok.',404:'Kayıt veya NextApproval servisi bulunamadı.',409:'Belge seçilemiyor, sürümü değişmiş veya onay sırası değişmiş.',413:'PDF 5 MB sınırını aşıyor.',422:'Seçilen kullanıcı artık doğrulanamıyor. Yeniden ara ve seç.',503:'NextStorage veya onay servisi şu anda bağlı değil. Belgenin kopyası oluşturulmadı.'};
      throw new Error(messages[response.status] ?? 'NextApproval işlemi tamamlanamadı.');
    }
    const pageImage=/^\/requests\/[a-f0-9-]+\/preview\/pages\/[1-9][0-9]*\?width=[0-9]+$/.test(path);
    if(pageImage){if(response.headers.get('Content-Type')!=='image/png')throw new Error('Önizleme kullanılamıyor.');return response;}
    const pdfResponse=path.endsWith('/pdf') || path.endsWith('/signed-pdf') || path.split('?')[0].endsWith('/frame');
    if(pdfResponse && !response.headers.get('Content-Type')?.startsWith('application/octet-stream')) throw new Error('PDF kaynağı doğrulanamadı.');
    const sealRead=(path.endsWith('/seal') || path==='/institution-seal') && (!init.method || init.method==='GET');
    if(sealRead && response.status!==204 && response.headers.get('Content-Type')!=='image/png') throw new Error('Kurum mührü doğrulanamadı.');
    if(response.status!==204 && !sealRead && !pdfResponse && !response.headers.get('Content-Type')?.includes('json')) throw new Error('NextApproval servisi bağlı değil.');
    return response;
  }
  private async run(fn:()=>Promise<void>){
    if(this.busy()) return;
    this.busy.set(true); this.error.set(''); this.feedback.set('');
    try{await fn();}catch(e){this.error.set(e instanceof Error?e.message:'İşlem tamamlanamadı.');}
    finally{this.busy.set(false);}
  }
  private async load(){
    if(this.queueOnly()){await this.loadQueue();return;}
    this.records.set(await (await this.call('/requests')).json() as Request[]);
    await this.loadDetail(this.requestedDetailId());
  }
  private async loadDetail(id:string){
    this.pinnedDetail.set(null);this.detailError.set('');
    if(!/^[a-f0-9-]{36}$/.test(id))return;
    try{
      const row=await (await this.call('/requests/'+id)).json() as Request;
      if(id===this.requestedDetailId())this.pinnedDetail.set(row);
    }catch{if(id===this.requestedDetailId())this.detailError.set('Bu onay kaydı açılamadı.');}
  }
  private async loadQueue(){
    const fetchPage=async()=>await (await this.call('/signing-queue?offset='+this.queueOffset())).json() as SigningQueue;
    let page=await fetchPage();
    if(this.queueOffset()>0&&!page.items.length){
      this.queueOffset.set(Math.max(0,Math.floor((page.total-1)/50)*50));page=await fetchPage();
    }
    this.queueTotal.set(page.total);this.records.set(page.items);
    if(!page.items.some(r=>r.id===this.queueSelectedId())){this.queueSelectedId.set('');this.clearQueuePreview();}
  }
  async reloadQueue(){await this.run(()=>this.loadQueue());}
  async refreshSigningSetup(){
    await this.run(async()=>{
      const session=await (await this.call('/session')).json() as {boundSigningAvailable?:boolean;storageAvailable?:boolean};
      this.boundSigningAvailable.set(Boolean(session.boundSigningAvailable));
      this.storageAvailable.set(Boolean(session.storageAvailable));
      this.feedback.set(this.boundSigningAvailable()?'Hesap sertifika kaydı hazır.':'Sertifika kaydı veya sağlayıcı doğrulaması henüz hazır değil.');
    });
  }
  async pageQueue(change:number){
    await this.run(async()=>{this.clearQueuePreview();this.queueSelectedId.set('');this.queueOffset.update(x=>Math.max(0,x+change));await this.loadQueue();});
  }
  chooseQueued(event:Event){
    this.clearQueuePreview();
    this.queueSelectedId.set((event.target as HTMLSelectElement).value);
    const row=this.queueSelected();
    if(row)void this.previewQueued(row);
  }
  private clearQueuePreview(){
    this.clearLargePreview();
    this.queuePreview.set(null);
    if(this.queueBlobUrl){URL.revokeObjectURL(this.queueBlobUrl);this.queueBlobUrl=null;}
  }
  clearLargePreview(){
    this.largeGeneration++;
    const old=this.largeSrc();
    if(old)URL.revokeObjectURL(old);
    this.largeSrc.set(null);this.largeBusy.set(false);this.largeError.set('');
  }
  openLargePreview(r:Request,dialog:HTMLDialogElement){
    if(dialog.open)return;
    dialog.showModal();
    this.largeFitWidth.set(false);
    this.largePageIndex.set(1);this.largePageCount.set(0);
    void this.loadLargePage(r,1);
  }
  largePage(r:Request,delta:number){
    const page=this.largePageIndex()+delta;
    if(page>=1&&page<=this.largePageCount()&&!this.largeBusy())void this.loadLargePage(r,page);
  }
  private async loadLargePage(r:Request,page:number){
    this.clearLargePreview();
    const generation=this.largeGeneration;
    this.largeBusy.set(true);this.largePageIndex.set(page);
    try{
      const width=Math.round(Math.max(640,Math.min(2000,window.innerWidth)));
      const response=await this.call('/requests/'+r.id+'/preview/pages/'+page+'?width='+width);
      const count=Number(response.headers.get('X-NextApprove-Page-Count'));
      if(!Number.isInteger(count)||count<page||response.headers.get('Content-Type')!=='image/png')throw new Error();
      const image=await response.blob();
      if(generation!==this.largeGeneration||this.queueDestroyed||r.id!==this.queueSelectedId())return;
      this.largePageCount.set(count);this.largeSrc.set(URL.createObjectURL(image));
    }catch{if(generation===this.largeGeneration&&!this.queueDestroyed)this.largeError.set('Tam ekran önizleme açılamadı. Belgeyi aynı panelden indirebilirsin.');}
    finally{if(generation===this.largeGeneration&&!this.queueDestroyed)this.largeBusy.set(false);}
  }
  async previewQueued(r:Request){
    if(!this.queueOnly()||r.id!==this.queueSelectedId())return;
    await this.run(async()=>{
      this.clearQueuePreview();
      const blob=await (await this.call('/requests/'+r.id+'/pdf')).blob();
      if(this.queueDestroyed||r.id!==this.queueSelectedId())return;
      if(await blob.slice(0,5).text()!=='%PDF-')throw new Error('PDF önizlenemedi.');
      if(this.queueDestroyed||r.id!==this.queueSelectedId())return;
      this.queueBlobUrl=URL.createObjectURL(new Blob([blob],{type:'application/pdf'}));
      this.queuePreview.set(this.sanitizer.bypassSecurityTrustResourceUrl(this.queueBlobUrl));
    });
  }
  state(v:string){return ({PENDING:'Bekliyor',APPROVED:'Onaylandı',REJECTED:'Reddedildi'} as Record<string,string>)[v] ?? v;}
  eligible(r:Request,s:Step){return r.status==='PENDING' && s.state==='PENDING' && s.assignee===this.subject() &&
    (r.mode==='PARALLEL' || r.steps.every(x=>x.position>=s.position || x.state==='APPROVED'));}
  setPerson(i:number,e:Event){
    const value=(e.target as HTMLSelectElement).value;
    this.people.update(p=>({...p,[i]:value}));
  }
  editQuery(i:number,e:Event){
    this.queries.update(q=>({...q,[i]:(e.target as HTMLInputElement).value}));
    this.lookups.update(({[i]:_old,...rest})=>rest);
  }
  canSearch(query:string){return !query.includes('*') && (query.match(/[\p{L}\p{N}]/gu)?.length ?? 0)>=3;}
  async search(i:number){
    const q=(this.queries()[i]||'').trim();
    if(!this.canSearch(q))return;
    await this.run(async()=>{
      try{
        const rows=await (await this.call('/assignees?query='+encodeURIComponent(q))).json() as AssigneeChoice[];
        if((this.queries()[i]||'').trim()===q)this.lookups.update(prev=>({...prev,[i]:rows}));
      }catch(e){
        throw new Error(e instanceof Error && e.message.includes('yetkin yok')?'NextID kişi araması için dizin okuma yetkisi gerekiyor.':'NextID kişi araması tamamlanamadı.');
      }
    });
  }
  add(){if(this.positions().length<20)this.positions.update(p=>[...p,p.length+1]);}
  remove(){if(this.positions().length>1){
    const i=this.positions().length;
    this.positions.update(p=>p.slice(0,-1));
    this.people.update(({[i]:_removed,...rest})=>rest);
    this.queries.update(({[i]:_q,...rest})=>rest);
    this.lookups.update(({[i]:_r,...rest})=>rest);
  }}
  changeDocumentSource(e:Event){
    const mode=(e.target as HTMLSelectElement).value==='storage'?'storage':'upload';
    this.stopStorageSearch();
    this.pickerGeneration++;this.loadingStoredPdfs.set(false);
    this.selectedDocument.set('');this.pickedFile.set(null);this.expectedSelection='';
    this.documentSource.set(mode);
  }
  editDraftTitle(e:Event){this.titleEdited=true;this.draftTitle.set((e.target as HTMLInputElement).value);}
  private titleFrom(name:string){if(!this.titleEdited)this.draftTitle.set(name.replace(/\.pdf$/i,'').slice(0,140));}
  pickDraftFile(event:Event){
    const file=(event.target as HTMLInputElement).files?.[0]??null;
    this.pickedFile.set(file);
    if(file)this.titleFrom(file.name);
  }
  allowDraftDrop(event:DragEvent){this.drafts.allowDrop(event);}
  dropDraft(event:DragEvent){
    const draft=this.drafts.readDrop(event);
    if(draft&&this.storageAvailable()&&!this.busy()&&!this.submitting())this.applyDraft(draft);
  }
  private applyDraft(draft:ApprovalDraft){
    if(draft.source==='upload'&&draft.invalidDrop){
      this.error.set('NextStorage’dan geçerli bir PDF veya bilgisayarından en fazla 5 MB olan tek bir PDF bırak.');return;
    }
    this.stopStorageSearch();
    const input=this.nativePdfInput()?.nativeElement;if(input)input.value='';
    this.pickerGeneration++;this.loadingStoredPdfs.set(false);this.selectedDocument.set('');
    this.pickedFile.set(null);this.expectedSelection='';this.error.set('');this.feedback.set('');
    this.documentSource.set(draft.source);
    if(draft.source==='upload'){
      if(draft.file){this.pickedFile.set(draft.file);this.titleFrom(draft.file.name);}
    }else{
      this.expectedSelection=draft.objectId&&draft.version?draft.objectId+':'+draft.version:'';
      void this.loadStoredPdfs();
    }
  }
  chooseStoredPdf(file:StoredDocumentChoice){
    if(this.documentSource()==='storage'&&!this.submitting()&&isStoredDocumentRef(file)){
      void this.loadStoredPdfs(file.objectId+':'+file.version);
    }
  }
  private stopStorageSearch(){this.storageSearchAbort?.abort();}
  async loadStoredPdfs(preselect=this.expectedSelection){
    if(!preselect)return;
    this.stopStorageSearch();
    const abort=this.storageSearchAbort=new AbortController();
    const generation=++this.pickerGeneration;
    this.loadingStoredPdfs.set(true);this.storagePickerError.set('');this.storedPdfs.set([]);this.selectedDocument.set('');
    const current=()=>!abort.signal.aborted&&!this.queueDestroyed&&generation===this.pickerGeneration&&this.documentSource()==='storage';
    const eligiblePdf=(x:StoredPdf)=>x.state==='ready'&&x.mediaType==='application/pdf'&&x.size>=5&&x.size<=5_000_000&&!!x.objectId&&!!x.version;
    try{
      const identity=this.auth.user()?.id;
      const request=async(path:string,init:RequestInit={})=>{
        const send=async(refresh=false)=>{
          const token=await this.auth.getAccessToken(refresh);
          if(!token||!current()||!identity||this.auth.user()?.id!==identity)throw new Error();
          const headers=new Headers(init.headers);headers.set('Authorization','Bearer '+token);
          return fetch('/api/nextstorage/personal/'+path,{...init,headers,signal:abort.signal,credentials:'omit',redirect:'error',cache:'no-store'});
        };
        let response=await send();
        if(response.status===401||response.status===403)response=await send(true);
        if(!response.ok||!response.headers.get('content-type')?.includes('application/json')||this.auth.user()?.id!==identity)throw new Error();
        return response.json();
      };
      {
        const [objectId,version,...extra]=preselect.split(':');
        let file:StoredPdf|undefined;
        if(!extra.length&&isStoredDocumentRef({objectId,version})){
          try{
            const row=await request('objects/'+objectId+'/status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version})}) as StoredPdf;
            if(eligiblePdf(row)&&row.objectId===objectId&&row.version===version)file=row;
          }catch{/* The current user cannot select this exact version. */}
        }
        if(!current())return;
        if(file){this.storedPdfs.set([file]);this.selectedDocument.set(preselect);this.titleFrom(file.name);}
        else{this.storagePickerError.set('Bu PDF sürümü seçilemiyor. NextStorage’dan uygun bir PDF seç.');this.expectedSelection='';}
        return;
      }
    }catch{if(current())this.storagePickerError.set('NextStorage belgeleri şu anda alınamadı.');}
    finally{if(current())this.loadingStoredPdfs.set(false);}
  }
  async create(e:SubmitEvent){
    e.preventDefault(); const form=e.currentTarget as HTMLFormElement;
    const body=new FormData(form);
    if(this.documentSource()==='storage'){
      const selected=this.storedPdfs().find(x=>x.objectId+':'+x.version===this.selectedDocument());
      if(!selected){this.error.set('NextStorage’dan bir PDF seç.');return;}
      body.set('storageObject',selected.objectId);body.set('storageVersion',selected.version);
      body.delete('pdf');
    }else if(this.pickedFile()){body.set('pdf',this.pickedFile()!);}
    else if(this.toolsDraft()){this.error.set('İmzaya göndermek için bir PDF seç.');return;}
    for(const i of this.positions()){
      const own=(this.people()[i] || (i===1?'self':'other'))==='self';
      const username=String(body.get('user-'+i) ?? '').trim();
      if(!own && !username){this.error.set('Başka bir onaylayan için ara ve sonuçtan kişi seç.');return;}
      body.append('assignees',own?'SELF':'USER:'+username);
      body.delete('who-'+i); body.delete('user-'+i);body.delete('query-'+i);
    }
    await this.run(async()=>{
      this.submitting.set(true);
      try{
        await this.call('/requests',{method:'POST',body});form.reset();
        this.selectedDocument.set('');this.pickedFile.set(null);this.draftTitle.set('');this.titleEdited=false;
        this.documentSource.set('upload');
        if(this.signingIntent()){const method=form.querySelector<HTMLSelectElement>('select[name=methods]');if(method)method.value='ESIGN';}
        this.positions.set([1]);this.people.set({});this.lookups.set({});this.queries.set({});
        this.feedback.set('İstek gönderildi. Durumunu NextApprove onay kayıtlarından takip edebilirsin.');
        if(!this.toolsDraft())await this.load();
      } finally {this.submitting.set(false);}
    });
  }
  async decide(e:SubmitEvent,r:Request){
    e.preventDefault(); const action=(e.submitter as HTMLButtonElement|null)?.value;
    const reason=String(new FormData(e.currentTarget as HTMLFormElement).get('reason') ?? '').trim();
    if(action==='REJECT' && !reason){this.error.set('Ret gerekçesini yaz.');return;}
    if(action!=='REJECT' && action!=='APPROVE')return;
    await this.run(async()=>{
      const response=await this.call('/requests/'+r.id+'/decision',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,reason,digest:r.digest})});
      const updated=await response.json() as Request;
      this.feedback.set(updated.status==='APPROVED'?'Onaylandı. Bu belge için gerekli adımlar tamamlandı.':
        updated.status==='REJECTED'?'Ret kaydedildi. Onay akışı durdu.':'Onayın kaydedildi. Diğer adımlar bekleniyor.');
      await this.load();
    });
  }
  expiry(value:string){return new Date(value).toLocaleString('tr-TR');}
  async prepare(r:Request){
    await this.run(async()=>{
      const response=await this.call('/requests/'+r.id+'/signing-preparations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({digest:r.digest})});
      const prepared=await response.json() as Preparation;
      this.preparations.update(prev=>({...prev,[r.id]:prepared}));
    });
  }
  private showSeal(asset:Blob|null){
    const old=this.sealImage();
    if(old.startsWith('blob:')) URL.revokeObjectURL(old);
    this.sealAsset.set(asset);this.sealImage.set(asset ? URL.createObjectURL(asset) : '');
  }
  private labelFrom(response:Response){
    return decodeURIComponent((response.headers.get('X-NextApprove-Label') || 'Elektronik imza').replace(/\+/g,' '));
  }
  private async loadInstitutionSeal(){
    const response=await this.call('/institution-seal');
    this.sealLabel.set(this.labelFrom(response));
    this.showSeal(response.status===204 ? null : await response.blob());
  }
  editSealLabel(e:Event){this.sealLabel.set((e.target as HTMLInputElement).value);}
  async saveInstitutionSeal(){
    const asset=this.sealAsset();if(!asset)return;
    const label=this.sealLabel().trim().normalize('NFC') || 'Elektronik imza';
    if(!/^[\p{L}\p{N} .,&()_\-]{1,48}$/u.test(label)){this.error.set('Etikette yalnız harf, rakam veya basit noktalama kullan.');return;}
    await this.run(async()=>{
      const body=new FormData();body.set('label',label);body.set('seal',asset,'seal.png');
      await this.call('/institution-seal',{method:'PUT',body});
      await this.loadInstitutionSeal();
      this.feedback.set('Kurum mührü kaydedildi. Yeni imzalarda bu mühür kullanılacak.');
    });
  }
  async resetInstitutionSeal(){
    await this.run(async()=>{
      await this.call('/institution-seal',{method:'DELETE'});
      await this.loadInstitutionSeal();
      this.feedback.set('Yeni imzalarda varsayılan NextApprove mührü kullanılacak.');
    });
  }
  async chooseSeal(e:Event){
    const input=e.target as HTMLInputElement;
    const file=input.files?.[0]; input.value='';
    if(!file)return;
    if(file.type!=='image/png' || file.size<33 || file.size>524288){this.error.set('512 KB veya daha küçük bir PNG seç.');return;}
    const bytes=new Uint8Array(await file.arrayBuffer());
    const v=new DataView(bytes.buffer);
    if(v.getUint32(0)!==0x89504e47 || v.getUint32(4)!==0x0d0a1a0a || v.getUint32(12)!==0x49484452
      || !v.getUint32(16) || !v.getUint32(20) || v.getUint32(16)>1600 || v.getUint32(20)>1600){
      this.error.set('PNG geçersiz veya 1600 × 1600 sınırından büyük.');return;
    }
    this.error.set('');this.showSeal(file);
  }
  async signOnMac(r:Request){
    if (!this.localCardPilot || this.busy() || (this.queueOnly()&&(!this.queuePreview()||r.id!==this.queueSelectedId()))) return;
    await this.run(async()=>{
      const base='/requests/'+r.id+'/signing-preparations';
      const preparation=await (await this.call(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({digest:r.digest})})).json() as Preparation;
      this.preparations.update(prev=>({...prev,[r.id]:preparation}));
      const pdf=await (await this.call(base+'/'+preparation.id+'/pdf')).blob();
      const seal=await this.call(base+'/'+preparation.id+'/seal');
      const asset=seal.status===204 ? new Blob() : await seal.blob();
      const label=seal.status===204 ? '' : this.labelFrom(seal);
      this.cardRequest.set(r.id);
      try {
        const response=await fetch('http://127.0.0.1:48761/v1/sign-sample',{
          method:'POST',mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
          headers:{'Content-Type':'application/octet-stream','X-NextApprove-PDF-SHA256':preparation.digest,
            'X-NextApprove-Seal-Bytes':String(asset.size),'X-NextApprove-Label':encodeURIComponent(label),'X-NextApprove-Lang':document.documentElement.lang || 'tr'},
          body:new Blob([pdf,asset]),signal:AbortSignal.timeout(190000)
        }).catch(()=>null);
        if(!response){this.error.set('Mac imza bileşenine ulaşılamadı. Chrome yerel ağ erişimi istediyse izin durumunu kontrol et.');return;}
        if(response.status===409){this.feedback.set('İmza iptal edildi. Belge beklemede.');return;}
        if(!response.ok || response.headers.get('Content-Type')!=='application/pdf'){
          this.error.set('Kartla test imzası tamamlanmadı. PIN’i art arda deneme; kartı ve AKİS bağlantısını kontrol et.');return;
        }
        const signed=await response.blob();
        this.signedTests.update(previous=>({...previous,[r.id]:signed}));
        this.downloadTest(signed);
        this.feedback.set('Kart imzası ve PDF bütünlüğü Mac’te doğrulandı; imzalı test PDF’si indirildi. Onay kaydı beklemede.');
      } finally { this.cardRequest.set(''); }
    });
  }
  async signForApproval(r:Request){
    if(!this.canUseCardBridge || !this.boundSigningAvailable() || (this.queueOnly()&&(!this.queuePreview()||r.id!==this.queueSelectedId())))return;
    await this.run(async()=>{
      const bridge=await fetch('http://127.0.0.1:48761/v1/status',{mode:'cors',credentials:'omit',
        cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(30000)}).catch(()=>null);
      if(!bridge || bridge.status!==204)
        throw new Error('Mac imza bileşenini aç ve bu NextLife adresine yerel ağ izni ver.');
      const base='/requests/'+r.id+'/signing-preparations';
      const p=await (await this.call(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({digest:r.digest})})).json() as Preparation;
      const path=base+'/'+p.id;
      const frame=await this.call(path+'/frame?lang='+encodeURIComponent(document.documentElement.lang || 'tr'),{method:'POST'});
      const digest=frame.headers.get('X-NextApprove-PDF-SHA256');
      if(!digest || !/^[a-f0-9]{64}$/.test(digest))throw new Error('İmza belgesinin özeti doğrulanamadı.');
      const documentBytes=await frame.blob();
      this.cardRequest.set(r.id);
      try{
        const signed=await fetch('http://127.0.0.1:48761/v1/sign-frame',{
            method:'POST',mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
            headers:{'Content-Type':'application/pdf','X-NextApprove-PDF-SHA256':digest},
            body:documentBytes,signal:AbortSignal.timeout(190000)
        }).catch(()=>null);
        if(!signed)throw new Error('Mac imza bileşenine ulaşılamadı.');
        if(signed.status===409){this.feedback.set('İmza iptal edildi.');return;}
        if(!signed.ok || signed.headers.get('Content-Type')!=='application/pdf')
          throw new Error('Kart imzası alınamadı. PIN’i art arda deneme.');
        const result=await signed.blob();
        const receipt=await this.call(path+'/result',{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:result})
          .catch(()=>{throw new Error('Sunucu imzayı, sertifikayı veya imzacı eşleşmesini kabul etmedi. Onay kaydı değişmedi.');});
        const updated=await receipt.json() as Request;
        this.feedback.set(updated.status==='APPROVED'?'E-imza doğrulandı ve onay kaydı tamamlandı.':'E-imza kaydedildi. Diğer adımlar bekleniyor.');
        await this.load();
      }finally{this.cardRequest.set('');}
    });
  }
  async downloadBound(r:Request,s:Step){
    await this.run(async()=>{
      const pdf=await (await this.call('/requests/'+r.id+'/steps/'+s.position+'/signed-pdf')).blob();
      const url=URL.createObjectURL(pdf);
      const a=document.createElement('a');a.href=url;a.download='NextApprove-Imzali.pdf';a.click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    });
  }
  downloadTest(pdf:Blob){
    const url=URL.createObjectURL(pdf);
    const a=document.createElement('a');a.href=url;a.download='NextApprove-Test-Imzali.pdf';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  async cancelPreparation(r:Request,p:Preparation){
    await this.run(async()=>{
      await this.call('/requests/'+r.id+'/signing-preparations/'+p.id,{method:'DELETE'});
      this.preparations.update(({[r.id]: _previous,...rest})=>rest);
    });
  }
  async download(r:Request,p?:Preparation){
    const path='/requests/'+r.id+(p?'/signing-preparations/'+p.id:'')+'/pdf';
    await this.run(async()=>{const pdf=await (await this.call(path)).blob();
      const url=URL.createObjectURL(pdf); const a=document.createElement('a');a.href=url;a.download='NextApproval.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
    });
  }
}

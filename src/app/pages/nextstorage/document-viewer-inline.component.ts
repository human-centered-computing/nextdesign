import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject, input, output, signal, untracked } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AuthService } from '@platform/core/auth/auth.service';
import { ApprovalDraftService } from '../nextapproval/approval-draft.service';

import { StoredDocumentRef } from '../../nextdesign/documents/document-reference-drag';
import { DocumentReferenceDrag } from '../../nextdesign/documents/document-reference-drag.directive';

import { DocumentPicker, StoredDocumentChoice } from '../../nextdesign/documents/document-picker.component';
type Preview={file:StoredDocumentChoice;url:string;frame?:SafeResourceUrl};
const MIME=new Set(['application/pdf','image/png','image/jpeg']);

@Component({
  selector:'nd-document-viewer-inline',standalone:true,imports:[DocumentReferenceDrag,DocumentPicker],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <section id="document-viewer-inline" aria-labelledby="document-viewer-heading">
      <header><h3 id="document-viewer-heading">Belgeyi görüntüle</h3><button type="button" (click)="closed.emit()">Kapat</button></header>
      <nd-document-picker fieldId="document-viewer-query" [autofocus]="true" (selected)="open($event)"/>
      <p class="drop-hint">Bir NextStorage belgesini görüntülemek için buraya bırakabilirsin.</p>
      @if(loadingPreview()){<p role="status">Belge açılıyor…</p>}
      @if(previewError()){<p role="alert">{{previewError()}}</p>}
      @if(preview();as current){
        <article>
          <header><h4 [ndDocumentDrag]="current.file">{{current.file.name}}</h4>
            <div class="actions">
              <a [href]="current.url" [download]="current.file.name">İndir</a>
              @if(canSign()&&current.file.mediaType==='application/pdf'&&current.file.size<=5000000){
                <button type="button" (click)="sign(current.file)">İmzaya gönder</button>
              }
            </div>
          </header>
          @if(current.frame){
            <iframe [src]="current.frame" [title]="current.file.name" referrerpolicy="no-referrer"></iframe>
          }@else{
            <img [src]="current.url" [alt]="current.file.name">
          }
        </article>
      }
    </section>`,
  styles:[`
    section{display:grid;gap:.8rem;padding:1rem clamp(1rem,4vw,2.5rem);border-block-start:1px solid var(--nd-border)}
    header,.actions{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}header{justify-content:space-between}
    h3,h4,p{margin:0}
    button,a{font:inherit;padding:.5rem .75rem;color:inherit;background:transparent;border:1px solid var(--nd-border);border-radius:.45rem}
    button{cursor:pointer;text-align:start}
    .drop-hint{border:1px dashed var(--nd-border);border-radius:.45rem;padding:.65rem .75rem}
    [draggable=true]{cursor:grab}
    article{display:grid;gap:.6rem}h4{overflow-wrap:anywhere}
    iframe{display:block;width:100%;height:clamp(300px,65vh,800px);border:1px solid var(--nd-border);border-radius:.45rem}
    img{max-width:100%;max-height:70vh;object-fit:contain;justify-self:start}
  `]
})
export class DocumentViewerInline {
  readonly closed=output();
  readonly canSign=input(false);
  readonly droppedDocument=input<StoredDocumentRef|null>(null);
  private readonly auth=inject(AuthService);
  private readonly sanitizer=inject(DomSanitizer);
  private readonly drafts=inject(ApprovalDraftService);
  readonly loadingPreview=signal(false);
  readonly previewError=signal('');
  readonly preview=signal<Preview|null>(null);
  private previewAbort?:AbortController;
  private destroyed=false;

  constructor(){
    inject(DestroyRef).onDestroy(()=>{
      this.destroyed=true;this.previewAbort?.abort();this.clearPreview();
    });
    effect(()=>{const ref=this.droppedDocument();if(ref)untracked(()=>void this.open(ref));});
  }
  private async fetch(path:string,signal:AbortSignal,init:RequestInit={}){
    const identity=this.auth.user()?.id;
    const send=async(refresh=false)=>{
      const token=await this.auth.getAccessToken(refresh);
      if(signal.aborted||!identity||identity!==this.auth.user()?.id||!token)throw Error();
      const headers=new Headers(init.headers);
      headers.set('Authorization','Bearer '+token);
      return fetch('/api/nextstorage/personal/'+path,{...init,headers,credentials:'omit',redirect:'error',cache:'no-store',signal});
    };
    let response=await send();
    if(response.status===401||response.status===403)response=await send(true);
    if(!response.ok||identity!==this.auth.user()?.id)throw Error();
    return response;
  }
  private clearPreview(){
    const prior=this.preview();this.preview.set(null);
    if(prior)URL.revokeObjectURL(prior.url);
  }
  async open(ref:StoredDocumentRef){
    this.previewAbort?.abort();
    const ctrl=this.previewAbort=new AbortController();
    this.clearPreview();this.previewError.set('');this.loadingPreview.set(true);
    try{
      const init={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:ref.version})};
      const base='objects/'+encodeURIComponent(ref.objectId)+'/';
      const status=await this.fetch(base+'status',ctrl.signal,init);
      if(!status.headers.get('content-type')?.startsWith('application/json'))throw Error();
      const file=await status.json() as StoredDocumentChoice & {state:string};
      if(ctrl.signal.aborted||this.destroyed)return;
      if(file.objectId!==ref.objectId||file.version!==ref.version||file.state!=='ready')throw Error();
      if(!MIME.has(file.mediaType)||file.size<1||file.size>10*1024*1024)throw Error();
      const response=await this.fetch(base+'download',ctrl.signal,init);
      const blob=await response.blob();
      if(blob.type!==file.mediaType||blob.size!==file.size)throw Error();
      if(ctrl.signal.aborted||this.destroyed)return;
      const url=URL.createObjectURL(blob);
      this.preview.set({file,url,frame:blob.type==='application/pdf'?this.sanitizer.bypassSecurityTrustResourceUrl(url):undefined});
    }catch{if(!ctrl.signal.aborted&&!this.destroyed)this.previewError.set('Bu belge görüntülenemedi. Belgeyi tekrar seç.');}
    finally{if(!ctrl.signal.aborted&&!this.destroyed)this.loadingPreview.set(false);}
  }
  sign(file:StoredDocumentChoice){
    if(this.canSign()&&file.mediaType==='application/pdf'&&file.size<=5_000_000)this.drafts.openForPdfVersion(file.objectId,file.version);
  }
}

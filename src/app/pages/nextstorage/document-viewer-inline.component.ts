import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AuthService } from '@platform/core/auth/auth.service';
import { ApprovalDraftService } from '../nextapproval/approval-draft.service';

type Result={objectId:string;version:string;name:string;mediaType:string;size:number};
type Preview={file:Result;url:string;frame?:SafeResourceUrl};
const MIME=new Set(['application/pdf','image/png','image/jpeg']);

@Component({
  selector:'nd-document-viewer-inline',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <section id="document-viewer-inline" aria-labelledby="document-viewer-heading">
      <header><h3 id="document-viewer-heading">Belgeyi görüntüle</h3><button type="button" (click)="closed.emit()">Kapat</button></header>
      <form (submit)="submitSearch($event)">
        <label>NextStorage’da belge ara
          <input type="search" #query maxlength="150" placeholder="Belge adı" [value]="term()" (input)="edit($event)">
        </label>
        <button type="submit">Ara</button>
      </form>
      @if(searching()){<p role="status">Belgeler aranıyor…</p>}
      @if(searchError()){<p role="alert">{{searchError()}}</p>}
      @if(!searching()&&!searchError()){
        <ul aria-label="Belge sonuçları">
          @for(file of results();track file.objectId+':'+file.version){
            <li><button type="button" (click)="open(file)" [attr.aria-pressed]="preview()?.file?.objectId===file.objectId">{{file.name}}</button></li>
          }@empty{<li>Eşleşen belge yok.</li>}
        </ul>
        @if(truncated()){<p>İlk 50 belge gösteriliyor. Belge adını yazarak sonuçları daralt.</p>}
      }
      @if(loadingPreview()){<p role="status">Belge açılıyor…</p>}
      @if(previewError()){<p role="alert">{{previewError()}}</p>}
      @if(preview();as current){
        <article>
          <header><h4>{{current.file.name}}</h4>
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
    header,form,.actions{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}header{justify-content:space-between}
    h3,h4,p,ul{margin:0}label{display:grid;gap:.35rem;min-width:0;flex:1}
    input,button,a{font:inherit;padding:.5rem .75rem;color:inherit;background:transparent;border:1px solid var(--nd-border);border-radius:.45rem}
    button{cursor:pointer;text-align:start}form>button{align-self:end}input{min-width:0;width:100%;box-sizing:border-box}
    ul{display:grid;gap:.35rem;list-style:none;padding:0;max-block-size:13rem;overflow:auto}
    li button{display:block;max-width:100%;overflow-wrap:anywhere}li button[aria-pressed=true]{border-color:var(--nd-primary)}
    article{display:grid;gap:.6rem}h4{overflow-wrap:anywhere}
    iframe{display:block;width:100%;height:clamp(300px,65vh,800px);border:1px solid var(--nd-border);border-radius:.45rem}
    img{max-width:100%;max-height:70vh;object-fit:contain;justify-self:start}
  `]
})
export class DocumentViewerInline {
  readonly closed=output();
  readonly canSign=input(false);
  private readonly auth=inject(AuthService);
  private readonly sanitizer=inject(DomSanitizer);
  private readonly drafts=inject(ApprovalDraftService);
  private readonly query=viewChild.required<ElementRef<HTMLInputElement>>('query');
  readonly term=signal('');
  readonly results=signal<Result[]>([]);
  readonly truncated=signal(false);
  readonly searching=signal(false);
  readonly searchError=signal('');
  readonly loadingPreview=signal(false);
  readonly previewError=signal('');
  readonly preview=signal<Preview|null>(null);
  private searchAbort?:AbortController;
  private previewAbort?:AbortController;
  private timer?:ReturnType<typeof setTimeout>;
  private destroyed=false;

  constructor(){
    afterNextRender(()=>this.query().nativeElement.focus());
    inject(DestroyRef).onDestroy(()=>{
      this.destroyed=true;clearTimeout(this.timer);this.searchAbort?.abort();this.previewAbort?.abort();this.clearPreview();
    });
    void this.search();
  }
  edit(event:Event){
    this.term.set((event.target as HTMLInputElement).value);
    clearTimeout(this.timer);
    this.searchAbort?.abort();
    this.timer=setTimeout(()=>void this.search(),220);
  }
  submitSearch(event:Event){event.preventDefault();clearTimeout(this.timer);void this.search();}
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
  async search(){
    if(this.destroyed)return;
    this.searchAbort?.abort();
    const ctrl=this.searchAbort=new AbortController();
    const query=this.term().trim();
    this.searching.set(true);this.searchError.set('');
    try{
      const response=await this.fetch('search?q='+encodeURIComponent(query),ctrl.signal);
      if(!response.headers.get('content-type')?.startsWith('application/json'))throw Error();
      const data=await response.json() as {items:Result[];truncated:boolean};
      if(!ctrl.signal.aborted&&!this.destroyed){this.results.set(data.items);this.truncated.set(Boolean(data.truncated));}
    }catch{
      if(!ctrl.signal.aborted&&!this.destroyed){this.results.set([]);this.searchError.set('NextStorage belgeleri şu anda alınamadı.');}
    }finally{if(!ctrl.signal.aborted&&!this.destroyed)this.searching.set(false);}
  }
  private clearPreview(){
    const prior=this.preview();this.preview.set(null);
    if(prior)URL.revokeObjectURL(prior.url);
  }
  async open(file:Result){
    this.previewAbort?.abort();
    const ctrl=this.previewAbort=new AbortController();
    this.clearPreview();this.previewError.set('');this.loadingPreview.set(true);
    try{
      if(!MIME.has(file.mediaType)||file.size<1||file.size>10*1024*1024)throw Error();
      const response=await this.fetch('objects/'+encodeURIComponent(file.objectId)+'/download',ctrl.signal,{
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:file.version})
      });
      const blob=await response.blob();
      if(blob.type!==file.mediaType||blob.size!==file.size)throw Error();
      if(ctrl.signal.aborted||this.destroyed)return;
      const url=URL.createObjectURL(blob);
      this.preview.set({file,url,frame:blob.type==='application/pdf'?this.sanitizer.bypassSecurityTrustResourceUrl(url):undefined});
    }catch{if(!ctrl.signal.aborted&&!this.destroyed)this.previewError.set('Bu belge görüntülenemedi. Belgeyi tekrar seç.');}
    finally{if(!ctrl.signal.aborted&&!this.destroyed)this.loadingPreview.set(false);}
  }
  sign(file:Result){
    if(this.canSign()&&file.mediaType==='application/pdf'&&file.size<=5_000_000)this.drafts.openForPdfVersion(file.objectId,file.version);
  }
}

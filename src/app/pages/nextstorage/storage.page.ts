import { Component, computed, effect, inject, signal, untracked, DestroyRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { InfoNotePanelComponent } from '@platform/shared/ui/info-note-panel.component';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { STORAGE_COPY } from './storage.copy';
import { StoredDocumentRef } from '../../nextdesign/documents/document-reference-drag';
import { DocumentReferenceDrag } from '../../nextdesign/documents/document-reference-drag.directive';
import { ApprovalDraftService } from '../nextapproval/approval-draft.service';

interface FileRow {objectId?:string;version?:string;id?:string;name:string;state:string;mediaType:string;size:number;createdAt?:number;purpose?:string}
interface Resource {id:string;revision:string;title:string;canUpload:boolean;purpose:string}
interface Metrics {checkedAt:string;counts:Record<string,number>;api:string;capacity:string;backup:string;restore:string;availability:string}
@Component({selector:'nd-storage-page',standalone:true,imports:[DatePipe,DocumentReferenceDrag,InfoNotePanelComponent],templateUrl:'./storage.page.html',styleUrl:'./storage.page.scss'})
export class StoragePageComponent {
  private readonly auth=inject(AuthService);
  private readonly route=inject(ActivatedRoute);
  readonly workspaceDetail = inject(WorkspaceDetailService);
  readonly approvalDraft=inject(ApprovalDraftService);
  canSign(row:FileRow){
    return this.mode==='nextstorage'&&row.state==='ready'&&row.mediaType==='application/pdf'&&row.size<=5_000_000
      &&!!row.objectId&&!!row.version&&this.auth.hasPermission('nextapproval.view')&&this.auth.hasPermission('nextapproval.create');
  }
  signFile(row:FileRow){
    if(this.canSign(row)&&row.objectId&&row.version)this.approvalDraft.openForPdfVersion(row.objectId,row.version);
  }
  documentReference(row:FileRow):StoredDocumentRef|null{
    return this.mode==='nextstorage'&&row.state==='ready'&&row.objectId&&row.version
      ?{objectId:row.objectId,version:row.version}:null;
  }
  readonly i18n=inject(I18nService);
  readonly copy=computed(()=>STORAGE_COPY[this.i18n.legacyLanguage()]);
  readonly mode=(this.route.snapshot.data['mode'] as string | undefined)??this.route.snapshot.routeConfig?.path??'nextstorage';
  readonly fileDetails = computed(() => this.mode !== 'nextstorage' || this.workspaceDetail.detailed());
  readonly items=signal<FileRow[]>([]);
  readonly files=computed(()=>this.items().filter(file=>file.state!=='trashed'));
  readonly trash=computed(()=>this.items().filter(file=>file.state==='trashed'));
  private readonly previews=new Set<string>();
  readonly resources=signal<Resource[]>([]);
  readonly selected=signal<Resource|null>(null);
  readonly metrics=signal<Metrics|null>(null);
  readonly loading=signal(false);readonly busy=signal(false);readonly error=signal(false);readonly message=signal('');
  readonly truncated=signal(false);
  readonly trashTruncated=signal(false);
  readonly failureStatus=signal(0);
  readonly errorCopy=computed(()=>{
    if(this.i18n.legacyLanguage()!=='tr')return this.copy().error;
    switch(this.failureStatus()){
      case 401:return 'NextID oturumu dosya deposu için doğrulanamadı.';
      case 403:return 'Bu NextID hesabının dosya deposuna erişim yetkisi yok.';
      case 502:case 503:case 504:return 'Dosya deposu yanıt vermiyor. Bir süre sonra tekrar dene.';
      default:return this.copy().error;
    }
  });
  readonly canUpload=computed(()=>this.mode==='nextvote'?!!this.selected()?.canUpload:(this.auth.user()?.realmRoles??[]).includes('nextstorage.create'));
  private readonly identity=computed(()=>this.auth.user()?.id??null);
  private generation=0;
  private destroyed=false;
  constructor(){
    effect(()=>{this.identity();untracked(()=>{this.generation++;this.clear();void this.load();});});
    const timer=this.mode==='nextmonitor'?setInterval(()=>void this.load(),30000):undefined;
    inject(DestroyRef).onDestroy(()=>{clearInterval(timer);this.destroyed=true;this.generation++;this.resetPreviews();});
  }
  private clear(){this.resetPreviews();this.items.set([]);this.resources.set([]);this.selected.set(null);this.metrics.set(null);this.error.set(false);this.message.set('');this.busy.set(false);this.truncated.set(false);this.trashTruncated.set(false);}
  private async request(path:string,options:RequestInit={}):Promise<Response>{
    const generation=this.generation,identity=this.identity();
    const send=async(forceRefresh=false)=>{
      const token=await this.auth.getAccessToken(forceRefresh);
      if(!this.current(generation)||identity!==this.identity()||!token||!this.auth.isAuthenticated())throw Error('No session');
      const headers=new Headers(options.headers);
      headers.set('Authorization','Bearer '+token);
      return fetch('/api/'+path,{...options,headers,redirect:'error',credentials:'same-origin',cache:'no-store'});
    };
    let response=await send();
    const method=(options.method || 'GET').toUpperCase();
    if((response.status===401 || response.status===403) && method==='GET' && path.startsWith('nextstorage/')){
      const initial=response.status;
      await response.body?.cancel().catch(()=>{});
      try{response=await send(true);}
      catch{if(this.current(generation))this.failureStatus.set(initial);throw Error('Unable to refresh session');}
    }
    if(!response.ok){
      if(this.current(generation))this.failureStatus.set(response.status);
      throw Error('Request failed');
    }
    return response;
  }
  private current(g:number){return !this.destroyed&&g===this.generation;}
  async load(){
    const g=this.generation;this.loading.set(true);this.error.set(false);this.failureStatus.set(0);
    try{
      if(this.mode==='nextmonitor'){
        this.metrics.set(null);
        const m=await (await this.request('nextstorage/monitor')).json() as Metrics;
        if(this.current(g))this.metrics.set(m);
      }else if(this.mode==='nextvote'){
        const data=await (await this.request('nextvote/attachment-resources')).json() as {items:Resource[]};
        if(!this.current(g))return;this.resources.set(data.items);
        const old=this.selected();const selected=data.items.find(r=>r.id===old?.id&&r.revision===old?.revision)??data.items[0]??null;
        this.selected.set(selected);if(selected)await this.loadAttachments(selected,g);else this.items.set([]);
      }else{
        const data=await (await this.request('nextstorage/personal/files')).json() as {items:FileRow[];trash?:FileRow[];truncated:boolean;trashTruncated?:boolean};
        if(this.current(g)){this.items.set([...data.items,...(data.trash??[])]);this.truncated.set(data.truncated);this.trashTruncated.set(!!data.trashTruncated);}
      }
    }catch{if(this.current(g)){this.items.set([]);this.metrics.set(null);this.error.set(true);}}
    finally{if(this.current(g))this.loading.set(false);}
  }
  private resourcePath(r:Resource){return 'nextvote/resources/'+encodeURIComponent(r.id)+'/revisions/'+encodeURIComponent(r.revision)+'/attachments';}
  private async loadAttachments(r:Resource,g:number){
    const data=await (await this.request(this.resourcePath(r))).json() as {items:FileRow[]};
    if(this.current(g)&&this.selected()?.id===r.id&&this.selected()?.revision===r.revision)this.items.set(data.items);
  }
  select(r:Resource){this.selected.set(r);this.items.set([]);void this.load();}
  async upload(event:Event){
    const el=event.target as HTMLInputElement,file=el.files?.[0];el.value='';
    if(!file||!this.canUpload()||this.busy()||this.loading())return;
    this.message.set('');
    if(file.size>10*1024*1024||file.size===0||!['application/pdf','image/png','image/jpeg'].includes(file.type)){this.message.set(this.copy().invalid);return;}
    const g=this.generation;this.busy.set(true);
    try{
      if(this.mode==='nextvote'){
        const r=this.selected();if(!r)throw Error('No resource');
        await this.request(this.resourcePath(r),{method:'POST',headers:{'Content-Type':file.type,'X-Filename':encodeURIComponent(file.name),'X-Request-Key':crypto.randomUUID()},body:file});
      }else{
        const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer()))).map(b=>b.toString(16).padStart(2,'0')).join('');
        if(!this.current(g))return;
        const ref=await (await this.request('nextstorage/personal/intents',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:file.name,requestKey:crypto.randomUUID(),mediaType:file.type,size:file.size,sha256:hash})})).json() as {objectId:string;version:string};
        if(!this.current(g))return;
        await this.request('nextstorage/personal/objects/'+encodeURIComponent(ref.objectId)+'/content',{method:'PUT',headers:{'Content-Type':file.type,'X-NextStorage-Version':ref.version},body:file});
      }
      if(this.current(g))this.message.set(this.copy().uploaded);
    }catch{if(this.current(g))this.message.set(this.copy().uploadFailed);}
    finally{if(this.current(g)){this.busy.set(false);await this.load();}}
  }
  async download(row:FileRow){
    if(row.state!=='ready'||this.busy())return;
    const g=this.generation;this.busy.set(true);this.message.set('');
    try{
      const r=this.mode==='nextvote'?await this.request('nextvote/attachments/'+encodeURIComponent(row.id??'')+'/download',{method:'POST'}):
        await this.request('nextstorage/personal/objects/'+encodeURIComponent(row.objectId??'')+'/download',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:row.version})});
      const blob=await r.blob();if(!this.current(g))return;
      const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=row.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch{if(this.current(g))this.message.set(this.copy().downloadFailed);}
    finally{if(this.current(g))this.busy.set(false);}
  }
  private resetPreviews(){for(const url of this.previews)URL.revokeObjectURL(url);this.previews.clear();}
  private personalAction(row:FileRow,action:'download'|'trash'|'restore'){
    if(!row.objectId||!row.version)throw Error('Missing file reference');
    return this.request('nextstorage/personal/objects/'+encodeURIComponent(row.objectId)+'/'+action,
      {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:row.version})});
  }
  async preview(row:FileRow){
    if(this.mode!=='nextstorage'||row.state!=='ready'||this.busy())return;
    const tab=window.open('about:blank','_blank');
    if(!tab){this.message.set(this.copy().previewFailed);return;}
    tab.opener=null;
    const g=this.generation;this.busy.set(true);this.message.set('');
    try{
      const blob=await (await this.personalAction(row,'download')).blob();
      if(!this.current(g)||tab.closed){tab.close();return;}
      if(blob.type!==row.mediaType||!['application/pdf','image/png','image/jpeg'].includes(blob.type))throw Error('Unsupported preview');
      const url=URL.createObjectURL(blob);
      this.previews.add(url);
      tab.location.replace(url);
      setTimeout(()=>{if(this.previews.delete(url))URL.revokeObjectURL(url);},60_000);
    }catch{tab.close();if(this.current(g))this.message.set(this.copy().previewFailed);}
    finally{if(this.current(g))this.busy.set(false);}
  }
  async move(row:FileRow,action:'trash'|'restore'){
    if(this.mode!=='nextstorage'||!this.canUpload()||this.busy()||row.state!==(action==='trash'?'ready':'trashed'))return;
    const g=this.generation;this.busy.set(true);this.message.set('');
    try{
      const updated=await (await this.personalAction(row,action)).json() as FileRow;
      if(!this.current(g))return;
      this.items.update(items=>items.map(item=>item.objectId===updated.objectId&&item.version===updated.version?updated:item));
      this.message.set(action==='trash'?this.copy().trashed:this.copy().fileRestored);
    }catch{if(this.current(g))this.message.set(this.copy().changeFailed);}
    finally{if(this.current(g))this.busy.set(false);}
  }
  status(value:string){const labels=this.copy().states as Record<string,string>;return labels[value]??labels['unknown'];}
  count(state:string){return this.metrics()?.counts[state]??0;}
  rowKey(r:FileRow){return r.id??r.objectId??'';}
}

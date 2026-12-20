import { Injectable, signal } from '@angular/core';

const STORAGE_PDF_DRAG='application/x-nextlife-storage-pdf';
const id=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
export type ApprovalDraft = {source:'upload';file?:File;invalidDrop?:true} |
  {source:'storage';objectId?:string;version?:string};

@Injectable({providedIn:'root'})
export class ApprovalDraftService {
  private readonly pending=signal<ApprovalDraft|null>(null);
  readonly draft=this.pending.asReadonly();
  open(draft:ApprovalDraft={source:'storage'}){this.pending.set(draft);}
  /** Module entry point for a PDF snapshot already saved in NextStorage. */
  openForPdfVersion(objectId:string,version:string){
    if(id.test(objectId)&&id.test(version))this.open({source:'storage',objectId,version});
  }
  close(){this.pending.set(null);}
  drag(event:DragEvent,objectId:string,version:string){
    if(!event.dataTransfer||!id.test(objectId)||!id.test(version))return;
    event.dataTransfer.effectAllowed='link';
    event.dataTransfer.setData(STORAGE_PDF_DRAG,objectId+':'+version);
  }
  allowDrop(event:DragEvent){
    const data=event.dataTransfer;
    if(!data||!data.types.some(type=>type===STORAGE_PDF_DRAG||type==='Files'))return;
    event.preventDefault();data.dropEffect=data.types.includes(STORAGE_PDF_DRAG)?'link':'copy';
  }
  readDrop(event:DragEvent):ApprovalDraft|null {
    const data=event.dataTransfer;
    if(!data||!data.types.some(type=>type===STORAGE_PDF_DRAG||type==='Files'))return null;
    event.preventDefault();event.stopPropagation();
    const [objectId,version,...extra]=data.getData(STORAGE_PDF_DRAG).split(':');
    if(id.test(objectId)&&id.test(version)&&!extra.length)return {source:'storage',objectId,version};
    if(data.files.length===1){
      const file=data.files[0];
      if(/\.pdf$/i.test(file.name)&&file.size>=5&&file.size<=5_000_000)return {source:'upload',file};
    }
    return {source:'upload',invalidDrop:true};
  }
  dropToOpen(event:DragEvent){const draft=this.readDrop(event);if(draft)this.open(draft);}
}

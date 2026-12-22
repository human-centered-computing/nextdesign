import { Injectable, signal } from '@angular/core';

import { allowDocumentDrop, hasDocumentDrag, isStoredDocumentRef, readDocumentDrop } from '../../nextdesign/documents/document-reference-drag';
export type ApprovalDraft = {source:'upload';file?:File;invalidDrop?:true;intent?:'approval'} |
  {source:'storage';objectId?:string;version?:string};

@Injectable({providedIn:'root'})
export class ApprovalDraftService {
  private readonly pending=signal<ApprovalDraft|null>(null);
  readonly draft=this.pending.asReadonly();
  open(draft:ApprovalDraft={source:'storage'}){this.pending.set(draft);}
  /** Module entry point for a PDF snapshot already saved in NextStorage. */
  openForPdfVersion(objectId:string,version:string){
    if(isStoredDocumentRef({objectId,version}))this.open({source:'storage',objectId,version});
  }
  /** Open a reviewable draft; do not upload the PDF or create an approval request. */
  openForApprovalPdf(file:File):boolean {
    if(file.type!=='application/pdf'||!/\.pdf$/i.test(file.name)||file.size<5||file.size>5_000_000)return false;
    this.open({source:'upload',file,intent:'approval'});
    return true;
  }
  close(){this.pending.set(null);}
  allowDrop(event:DragEvent){
    const data=event.dataTransfer;
    if(!data)return;
    if(hasDocumentDrag(data)){allowDocumentDrop(event);return;}
    if(data.types.includes('Files')){event.preventDefault();data.dropEffect='copy';}
  }
  readDrop(event:DragEvent):ApprovalDraft|null {
    const data=event.dataTransfer;
    if(!data)return null;
    if(hasDocumentDrag(data)){
      const ref=readDocumentDrop(event);
      return ref?{source:'storage',...ref}:{source:'upload',invalidDrop:true};
    }
    if(!data.types.includes('Files'))return null;
    event.preventDefault();event.stopPropagation();
    if(data.files.length===1){
      const file=data.files[0];
      if(/\.pdf$/i.test(file.name)&&file.size>=5&&file.size<=5_000_000)return {source:'upload',file};
    }
    return {source:'upload',invalidDrop:true};
  }
  dropToOpen(event:DragEvent){const draft=this.readDrop(event);if(draft)this.open(draft);}
}

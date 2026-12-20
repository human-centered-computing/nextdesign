import { Directive, input } from '@angular/core';
import { isStoredDocumentRef, StoredDocumentRef, writeDocumentDrag } from './document-reference-drag';

@Directive({
  selector:'[ndDocumentDrag]',
  standalone:true,
  host:{
    '[attr.draggable]':'hasReference() ? "true" : null',
    '(dragstart)':'start($event)',
  },
})
export class DocumentReferenceDrag {
  readonly ref=input<StoredDocumentRef|null>(null,{alias:'ndDocumentDrag'});
  hasReference():boolean{return isStoredDocumentRef(this.ref());}
  start(event:DragEvent):void {
    const ref=this.ref();
    if(!isStoredDocumentRef(ref))return;
    event.stopPropagation();
    writeDocumentDrag(event,ref);
  }
}

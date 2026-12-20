/** A reference to one immutable version already stored in NextStorage. */
export type StoredDocumentRef = {objectId:string;version:string};

export const DOCUMENT_REF_DRAG='application/x-nextlife-document-reference+json';
export const LEGACY_DOCUMENT_DRAG='application/x-nextlife-storage-document';
export const LEGACY_PDF_DRAG='application/x-nextlife-storage-pdf';
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

export function isStoredDocumentRef(value:unknown):value is StoredDocumentRef {
  if(!value||typeof value!=='object')return false;
  const ref=value as Partial<StoredDocumentRef>;
  return typeof ref.objectId==='string'&&uuid.test(ref.objectId)&&
    typeof ref.version==='string'&&uuid.test(ref.version);
}

export function writeDocumentDrag(event:DragEvent,ref:StoredDocumentRef):void {
  const data=event.dataTransfer;
  if(!data||!isStoredDocumentRef(ref)){event.preventDefault();return;}
  data.effectAllowed='link';
  data.setData(DOCUMENT_REF_DRAG,JSON.stringify({schema:1,objectId:ref.objectId,version:ref.version}));
}

export function hasDocumentDrag(data:DataTransfer):boolean {
  return [DOCUMENT_REF_DRAG,LEGACY_DOCUMENT_DRAG,LEGACY_PDF_DRAG].some(type=>data.types.includes(type));
}

export function allowDocumentDrop(event:DragEvent):void {
  const data=event.dataTransfer;
  if(!data||!hasDocumentDrag(data))return;
  event.preventDefault();
  data.dropEffect='link';
}

export function readDocumentDrop(event:DragEvent):StoredDocumentRef|null {
  const data=event.dataTransfer;
  if(!data||!hasDocumentDrag(data))return null;
  event.preventDefault();
  event.stopPropagation();
  if(data.types.includes(DOCUMENT_REF_DRAG)){
    const raw=data.getData(DOCUMENT_REF_DRAG);
    if(!raw||raw.length>200)return null;
    try{
      const ref:unknown=JSON.parse(raw);
      if(!isStoredDocumentRef(ref)||!('schema' in ref)||ref.schema!==1)return null;
      return {objectId:ref.objectId,version:ref.version};
    }catch{return null;}
  }
  const raw=data.getData(data.types.includes(LEGACY_DOCUMENT_DRAG)?LEGACY_DOCUMENT_DRAG:LEGACY_PDF_DRAG);
  if(raw.length!==73)return null;
  const [objectId,version]=raw.split(':');
  const ref={objectId,version};
  return isStoredDocumentRef(ref)?ref:null;
}

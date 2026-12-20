import { describe, expect, it } from 'vitest';
import { allowDocumentDrop, readDocumentDrop, DOCUMENT_REF_DRAG, LEGACY_DOCUMENT_DRAG, LEGACY_PDF_DRAG, writeDocumentDrag } from './document-reference-drag';

const ref={objectId:'c088da87-c2ee-4368-8a8c-1db90132b764',version:'9b14abdb-624a-4d56-a737-84ac82eadac9'};
function drag(){
  const payload=new Map<string,string>();
  const data={
    get types(){return [...payload.keys()];},
    dropEffect:'none',effectAllowed:'none',
    setData:(type:string,value:string)=>payload.set(type,value),
    getData:(type:string)=>payload.get(type)??'',
  };
  let prevented=false;
  const event={dataTransfer:data,preventDefault(){prevented=true;},stopPropagation(){}} as unknown as DragEvent;
  return {data,event,prevented:()=>prevented};
}

describe('NextStorage document drag',()=>{
  it('transfers a versioned reference and never includes bytes, filename or credentials',()=>{
    const {data,event}=drag();
    writeDocumentDrag(event,{...ref,...{name:'private.pdf',token:'unused'}});
    expect(data.types).toEqual([DOCUMENT_REF_DRAG]);
    expect(JSON.parse(data.getData(DOCUMENT_REF_DRAG))).toEqual({schema:1,...ref});
    expect(readDocumentDrop(event)).toEqual(ref);
    expect(data.effectAllowed).toBe('link');
  });
  it('accepts both previous in-app types during a rolling update',()=>{
    for(const type of [LEGACY_PDF_DRAG,LEGACY_DOCUMENT_DRAG]){
      const legacy=drag();
      legacy.data.setData(type,ref.objectId+':'+ref.version);
      allowDocumentDrop(legacy.event);
      expect(legacy.prevented()).toBe(true);
      expect(legacy.data.dropEffect).toBe('link');
      expect(readDocumentDrop(legacy.event)).toEqual(ref);
    }
  });
  it('ignores unrelated drags and rejects malformed or unsupported references',()=>{
    const {data,event,prevented}=drag();
    data.setData('text/plain','a file');
    allowDocumentDrop(event);
    expect(prevented()).toBe(false);
    expect(readDocumentDrop(event)).toBeNull();
    data.setData(LEGACY_DOCUMENT_DRAG,ref.objectId+':'+ref.version+':not-a-reference');
    expect(readDocumentDrop(event)).toBeNull();
    data.setData(LEGACY_DOCUMENT_DRAG,ref.objectId+':'+ref.version);
    for(const value of ['not-json',JSON.stringify({schema:2,...ref}),JSON.stringify({schema:1,...ref,version:3})]){
      data.setData(DOCUMENT_REF_DRAG,value);
      expect(readDocumentDrop(event)).toBeNull();
    }
  });
});

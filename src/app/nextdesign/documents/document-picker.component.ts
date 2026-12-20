import {ChangeDetectionStrategy, Component, computed, inject, input, output} from '@angular/core';
import {AuthService} from '@platform/core/auth/auth.service';
import {SearchPage, SearchPicker} from '../components/search-picker.component';
import {StoredDocumentRef} from './document-reference-drag';

export type StoredDocumentChoice=StoredDocumentRef & {name:string;mediaType:string;size:number;createdAt?:number};
let pickerSequence=0;

@Component({
  selector:'nd-document-picker',standalone:true,imports:[SearchPicker],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <nd-search-picker [fieldId]="fieldId()" [autofocus]="autofocus()" [initialOpen]="initialOpen()"
      label="Belge ara" placeholder="Belge adı ara veya listeden seç" toggleLabel="Belge listesini aç veya kapat"
      resultsLabel="Belge sonuçları" [emptyMessage]="emptyMessage()" errorMessage="NextStorage belgeleri şu anda alınamadı."
      [itemKey]="itemKey" [itemLabel]="itemLabel" [dragRef]="dragRef" [load]="searchDocuments" (selected)="selected.emit($event)"/>
  `,
})
export class DocumentPicker {
  readonly fieldId=input('document-picker-'+(++pickerSequence));
  readonly scope=input<'signature'|'preview'>('preview');
  readonly autofocus=input(false);
  readonly initialOpen=input(false);
  readonly selected=output<StoredDocumentChoice>();
  readonly emptyMessage=computed(()=>this.scope()==='signature'?'Eşleşen PDF yok.':'Eşleşen belge yok.');
  readonly itemKey=(file:StoredDocumentChoice)=>file.objectId+':'+file.version;
  readonly itemLabel=(file:StoredDocumentChoice)=>file.name;
  readonly dragRef=(file:StoredDocumentChoice):StoredDocumentRef=>file;
  private readonly auth=inject(AuthService);

  readonly searchDocuments=async(query:string,offset:number,signal:AbortSignal):Promise<SearchPage<StoredDocumentChoice>>=>{
    const params=new URLSearchParams({q:query});
    if(this.scope()==='signature')params.set('scope','signature');
    if(offset)params.set('offset',String(offset));
    const identity=this.auth.user()?.id;
    const send=async(refresh=false)=>{
      const token=await this.auth.getAccessToken(refresh);
      if(signal.aborted||!identity||identity!==this.auth.user()?.id||!token)throw Error();
      return fetch('/api/nextstorage/personal/search?'+params.toString(),{
        headers:{Authorization:'Bearer '+token},credentials:'omit',redirect:'error',cache:'no-store',signal
      });
    };
    let response=await send();
    if(response.status===401||response.status===403)response=await send(true);
    if(!response.ok||identity!==this.auth.user()?.id||!response.headers.get('content-type')?.startsWith('application/json'))throw Error();
    return await response.json() as SearchPage<StoredDocumentChoice>;
  };
}

import { Injectable, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import type { FeedbackQrPreset } from '../nextvoice/feedback-qr';

type StorageRef={objectId:string;version:string;state:string;mediaType:string;size:number};
export type SavedQr={id:string;createdAt:string;preset:FeedbackQrPreset & Pick<StorageRef,'objectId'|'version'>};
const JSON_TYPE={'Content-Type':'application/json'};
const MAX_PDF=4*1024*1024;

@Injectable({providedIn:'root'})
export class FeedbackQrLibrary {
 private readonly auth=inject(AuthService);
 private async request(path:string,signal:AbortSignal,init:RequestInit={},identity=this.auth.user()?.id){
  const token=await this.auth.getAccessToken();
  if(signal.aborted||!identity||identity!==this.auth.user()?.id||!token)throw new Error('identity');
  const headers=new Headers(init.headers);headers.set('Authorization','Bearer '+token);
  const r=await fetch('/api/'+path,{...init,headers,redirect:'error',cache:'no-store',credentials:'omit',signal});
  if(!r.ok||identity!==this.auth.user()?.id)throw new Error('request');
  return r;
 }
 async save(id:string,preset:FeedbackQrPreset,pdf:Blob,signal:AbortSignal):Promise<SavedQr>{
  const identity=this.auth.user()?.id;
  if(pdf.type!=='application/pdf'||pdf.size<5||pdf.size>MAX_PDF)throw new Error('pdf');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await pdf.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');
  const file=await (await this.request('nextstorage/personal/intents',signal,{method:'POST',headers:JSON_TYPE,body:JSON.stringify({
   name:'NextVoice QR - '+(preset.topic||'Form')+' - '+id.slice(0,8)+'.pdf',requestKey:id,mediaType:pdf.type,size:pdf.size,sha256:hash,
  })},identity)).json() as StorageRef;
  const path='nextstorage/personal/objects/'+encodeURIComponent(file.objectId)+'/';
  const uploaded=file.state==='ready'?file:await (await this.request(path+'content',signal,{method:'PUT',headers:{'Content-Type':pdf.type,'X-NextStorage-Version':file.version},body:pdf},identity)).json() as StorageRef;
  if(uploaded.state!=='ready'||uploaded.version!==file.version||uploaded.objectId!==file.objectId||uploaded.mediaType!==pdf.type||uploaded.size!==pdf.size)throw new Error('storage-pending');
  return await (await this.request('nextvoice/center/qr-presets/'+encodeURIComponent(id),signal,{method:'PUT',headers:JSON_TYPE,
   body:JSON.stringify({...preset,text:preset.text??'',target:preset.target??'',objectId:file.objectId,version:file.version})},identity)).json() as SavedQr;
 }
 async projects(query:string,signal:AbortSignal):Promise<{id:string;title:string}[]> {
  return (await this.request('nextproject/projects?'+new URLSearchParams({query,page:'0'}),signal)).json();
 }
 async list(page:number,signal:AbortSignal):Promise<{items:SavedQr[];hasNext:boolean}>{
  return await (await this.request('nextvoice/center/qr-presets?page='+page,signal)).json();
 }
 async file(row:SavedQr,signal:AbortSignal):Promise<Blob>{
  const response=await this.request('nextstorage/personal/objects/'+encodeURIComponent(row.preset.objectId)+'/download',signal,{
   method:'POST',headers:JSON_TYPE,body:JSON.stringify({version:row.preset.version})
  });
  const blob=await response.blob();
  if(blob.type!=='application/pdf'||blob.size<5||blob.size>MAX_PDF)throw new Error('pdf');
  return blob;
 }
}

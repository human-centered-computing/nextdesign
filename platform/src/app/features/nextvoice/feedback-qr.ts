import type { FeedbackKind } from './nextvoice.service';

export const QR_FEEDBACK_KINDS = ['PROBLEM','SUGGESTION','REQUEST','COMPLAINT','OBJECTION','APPRECIATION','THANKS','OTHER'] as const;
export interface FeedbackQrPreset { kind:FeedbackKind|''; topic:string; place:string; target?:string; text?:string; projectId?:string; }
function label(value:string|null,limit:number):string|null{
 const text=(value??'').trim().normalize('NFC');
 return text.length<=limit&&/^[\p{L}\p{M}\p{N} .,’'()&–—\-]*$/u.test(text)?text:null;
}
export function validateFeedbackQr(value:FeedbackQrPreset):FeedbackQrPreset|null {
 const {kind,topic,place,text:template,projectId}=value;
 if(projectId&&!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(projectId))return null;
 const target=value.target??'';
 if(target&&!/^(?:@central|[A-Za-z0-9][A-Za-z0-9._:-]{0,99})$/.test(target))return null;
 const subject=label(topic,72),location=label(place,48);
 if((kind&&!QR_FEEDBACK_KINDS.some(v=>v===kind))||subject===null||location===null)return null;
 const text=(template??'').replace(/\r\n?/g,'\n');
 // Only public template text; disallow controls except line breaks and tabs.
 if(text.length>250||/[\p{Cc}\p{Cf}]/u.test(text.replace(/[\n\t]/g,'')))return null;
 return {kind:(kind??'') as FeedbackKind|'',topic:subject,place:location,...(target?{target}:{}),...(text?{text}:{}),...(projectId?{projectId}:{})};
}
export function validQrKey(key:string):boolean {
 return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key);
}
export function feedbackQrLink(origin:string, key:string):string|null {
 if(!validQrKey(key))return null;
 const url=new URL('/nextvoice',origin);
 if(url.protocol!=='https:'&&!(url.protocol==='http:'&&isLocalQrHost(url.hostname)))return null;
 url.searchParams.set('qr',key);
 return url.href;
}
export function isLocalQrHost(host:string):boolean{
 return host==='localhost'||host.endsWith('.localhost')||host==='127.0.0.1'||host==='[::1]';
}
export function qrFeedbackTitle(preset:FeedbackQrPreset):string {
 return [preset.topic,preset.place].filter(Boolean).join(' · ');
}

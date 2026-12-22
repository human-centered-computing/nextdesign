import { InjectionToken } from '@angular/core';
import { PDFDocument } from 'pdf-lib';
import type { SurveyHandoff } from './nextvote-survey.service';

/** Internal approval draft only. Never includes identities, ballot records, credentials, or a signature. */
export async function makeSurveyApprovalPdf(doc:Document,data:SurveyHandoff,tr:boolean):Promise<File>{
 const file=await PDFDocument.create();
 const labels=tr ? {
  heading:'NextVote · Kapanan Anket Özeti',subtitle:'Kurum içi onay taslağı · Yayımlanmış sonuç değildir',
  id:'Anket kimliği',closed:'Kapanış (UTC)',invited:'Katılımcı',responded:'Yanıt',options:'Seçenek sonuçları'
 } : {
  heading:'NextVote · Closed survey summary',subtitle:'Internal approval draft · Not a publication',
  id:'Survey ID',closed:'Closed (UTC)',invited:'Participants',responded:'Responses',options:'Option totals'
 };
 const planned=[
  {s:labels.heading,size:31,bold:true},{s:labels.subtitle,size:18,bold:false},
  {s:data.title,size:27,bold:true},{s:data.question,size:21,bold:false},
  {s:labels.id+': '+data.id,size:15,bold:false},
  {s:labels.closed+': '+new Date(data.closedAt).toISOString(),size:16,bold:false},
  {s:labels.invited+': '+data.participantCount+'   '+labels.responded+': '+data.responseCount,size:20,bold:true},
  {s:labels.options,size:24,bold:true},
  ...data.options.map(o=>({s:o.label+': '+o.count,size:21,bold:false})),
 ];
 const W=825,H=1167,pad=58;
 const canvas=doc.createElement('canvas');canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('pdf rendering unavailable');
 const reset=()=>{ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#122e35';ctx.textBaseline='top';};
 reset();let y=pad,pages=0;
 const finish=async ()=>{
  if(++pages>6)throw new Error('survey report too large');
  const png=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(v=>v?resolve(v):reject(new Error('pdf image unavailable')),'image/png'));
  const img=await file.embedPng(await png.arrayBuffer());
  const page=file.addPage([595.28,841.89]);page.drawImage(img,{x:0,y:0,width:595.28,height:841.89});
  reset();y=pad;
 };
 for(const row of planned){
  const words=row.s.trim().split(/\s+/);const lineHeight=Math.ceil(row.size*1.35);
  ctx.font=(row.bold?'700 ':'400 ')+row.size+'px sans-serif';
  let text='';
  const line=async(value:string)=>{
   if(y+lineHeight>H-pad){await finish();ctx.font=(row.bold?'700 ':'400 ')+row.size+'px sans-serif';}
   ctx.fillText(value,pad,y);y+=lineHeight;
  };
  for(const part of words){
   if(ctx.measureText(part).width>W-2*pad){
    if(text){await line(text);text='';}
    let chunk='';for(const char of Array.from(part)){
      if(chunk&&ctx.measureText(chunk+char).width>W-2*pad){await line(chunk);chunk='';}chunk+=char;
    }text=chunk;continue;
   }
   const combined=text?text+' '+part:part;
   if(text&&ctx.measureText(combined).width>W-2*pad){await line(text);text=part;}else text=combined;
  }
  if(text)await line(text);y+=Math.ceil(row.size*.45);
 }
 await finish();
 file.setTitle('NextVote · Closed survey summary');
 const bits=await file.save();
 return new File([new Uint8Array(bits)],'NextVote-'+data.id+'.pdf',{type:'application/pdf'});
}

export const NEXTVOTE_REPORT = new InjectionToken<typeof makeSurveyApprovalPdf>('NextVote PDF draft renderer',{providedIn:'root',factory:()=>makeSurveyApprovalPdf});

import qrCode from 'qrcode';
import { isLocalQrHost, type FeedbackQrPreset } from '../nextvoice/feedback-qr';

export async function makeFeedbackQrPoster(doc:Document,url:string,preset:FeedbackQrPreset,tr:boolean):Promise<{image:string;pdf:Blob;title:string}>{
 const {PDFDocument}=await import('pdf-lib');
 const qr=doc.createElement('canvas');
 await qrCode.toCanvas(qr,url,{width:580,margin:4,errorCorrectionLevel:'M'});
 const canvas=doc.createElement('canvas');canvas.width=1000;canvas.height=1360;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('canvas');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,1000,1360);
 ctx.strokeStyle='#176761';ctx.lineWidth=5;ctx.strokeRect(55,55,890,1250);
 ctx.fillStyle='#173c40';ctx.textAlign='center';
 const host=new URL(url).hostname;
 const title='NextLife '+(isLocalQrHost(host)?'Localhost':host)+' '+(tr?'Geri Bildirim':'Feedback');
 ctx.font='bold 42px sans-serif';ctx.fillText('NEXTVOICE',500,155,820);
 ctx.font='bold 55px sans-serif';ctx.fillText(title,500,260,860);
 ctx.font='bold 41px sans-serif';if(preset.topic)ctx.fillText(preset.topic,500,342,820);
 ctx.font='36px sans-serif';if(preset.place)ctx.fillText(preset.place,500,405,820);
 ctx.drawImage(qr,210,434,580,580);
 ctx.font='35px sans-serif';ctx.fillText(tr?'Karekodu okutun ve NextID ile giriş yapın.':'Scan the QR code and sign in with NextID.',500,1110,820);
 ctx.font='bold 25px sans-serif';ctx.fillText(tr?'Açılacak adres':'Destination address',500,1172,820);
 ctx.font='27px monospace';ctx.fillText(url,500,1222,820);
 const image=canvas.toDataURL('image/png');
 const pdf=await PDFDocument.create();
 pdf.setTitle(title);pdf.setCreator('NextVoice');
 const page=pdf.addPage([595.28,841.89]);
 const poster=await pdf.embedPng(image);const width=583,height=width*1360/1000;
 page.drawImage(poster,{x:(595.28-width)/2,y:(841.89-height)/2,width,height});
 return {image,title,pdf:new Blob([new Uint8Array(await pdf.save())],{type:'application/pdf'})};
}

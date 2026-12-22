import { describe, it, expect } from 'vitest';
import { feedbackQrLink, qrFeedbackTitle, validateFeedbackQr } from './feedback-qr';

describe('NextVoice QR key and separately stored preset',()=>{
 const key='00000000-0000-4000-8000-000000000001';
 it('uses the deployment domain and only the opaque key in the URL',()=>{
  const url=new URL(feedbackQrLink('https://feedback.example.org/ignored',key)!);
  expect(url.href).toBe('https://feedback.example.org/nextvoice?qr='+key);
  expect(feedbackQrLink('http://external.example',key)).toBeNull();
  expect(feedbackQrLink('http://nextlife.localhost','1')).toBeNull();
 });
 it('keeps valid independent fields and editable prepared text',()=>{
  const text='Kapı arızalı.\nKonumu yazınız.';
  expect(validateFeedbackQr({kind:'',topic:'',place:'',target:'@central',text})).toEqual({kind:'',topic:'',place:'',target:'@central',text});
  expect(qrFeedbackTitle({kind:'PROBLEM',topic:'Asansör',place:'A Blok'})).toBe('Asansör · A Blok');
  expect(validateFeedbackQr({kind:'',topic:'',place:'',text:'a'.repeat(251)})).toBeNull();
 });
 it('allows an entirely blank preset and rejects invalid labels or destinations',()=>{
  expect(validateFeedbackQr({kind:'',topic:'',place:''})).toEqual({kind:'',topic:'',place:''});
  expect(validateFeedbackQr({kind:'PROBLEM',topic:'a@example.org',place:''})).toBeNull();
  expect(validateFeedbackQr({kind:'PROBLEM',topic:'Test',place:'',target:'a/b'})).toBeNull();
 });
});

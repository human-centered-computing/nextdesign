import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AiChatComponent } from './ai-chat.component';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';

describe('NextAI conversation clipboard',()=>{
 const clipboard=Object.getOwnPropertyDescriptor(navigator,'clipboard');
 afterEach(()=>{
  if(clipboard)Object.defineProperty(navigator,'clipboard',clipboard);
  else Reflect.deleteProperty(navigator,'clipboard');
 });
 function setup(compact:boolean){
  const api={get:vi.fn(()=>of(compact?{}:[])),post:vi.fn()};
  const io={readText:vi.fn().mockResolvedValue('pasted text'),writeText:vi.fn().mockResolvedValue(undefined)};
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:io});
  TestBed.configureTestingModule({imports:[AiChatComponent],providers:[
   {provide:ApiClient,useValue:api},{provide:AuthService,useValue:{hasPermission:()=>true}},
   {provide:I18nService,useValue:{translate:(key:string)=>key}},
  ]});
  const f=TestBed.createComponent(AiChatComponent);
  f.componentRef.setInput('compact',compact);f.detectChanges();
  return {f,api,io};
 }
 it('appends clipboard text even when draft text is selected',async()=>{
  const {f,api}=setup(true), c=f.componentInstance;
  await f.whenStable();
  const field=f.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
  c.text='before replace after';f.detectChanges();await f.whenStable();field.setSelectionRange(7,14);
  (f.nativeElement.querySelector('[data-testid="paste-draft"]') as HTMLButtonElement).click();
  await f.whenStable();
  expect(c.text).toBe('before replace afterpasted text');
  expect(field.value).toBe(c.text);
  expect(api.post).not.toHaveBeenCalled();
 });
 it('copies the complete draft through the accessible icon without sending it',async()=>{
  const {f,api,io}=setup(false), c=f.componentInstance;
  await f.whenStable();
  c.text='Draft from first to last'; f.detectChanges(); await f.whenStable();
  const button=f.nativeElement.querySelector('[data-testid="copy-draft"]') as HTMLButtonElement;
  const paste=f.nativeElement.querySelector('[data-testid="paste-draft"]') as HTMLButtonElement;
  expect(button.querySelector('svg')).not.toBeNull();
  expect(paste.getAttribute('aria-label')).toBeTruthy();
  button.click(); await Promise.resolve();
  expect(io.writeText).toHaveBeenCalledWith('Draft from first to last');
  expect(api.post).not.toHaveBeenCalled();
 });
 it('shows a copy button only for model replies, also in the full workspace',async()=>{
  const {f,io}=setup(false), c=f.componentInstance;
  c.messages.set([{role:'user',text:'Question'},{role:'assistant',text:'Answer'}] as Parameters<typeof c.messages.set>[0]);
  f.detectChanges();
  expect(f.nativeElement.querySelectorAll('.answer-copy').length).toBe(1);
  expect(io.writeText).not.toHaveBeenCalled();
  f.nativeElement.querySelector('.answer-copy').click();
  await Promise.resolve();
  expect(io.writeText).toHaveBeenCalledWith('Answer');
 });
 it('describes filter status and renders each effective data class',()=>{
  const {f}=setup(true), c=f.componentInstance;
  const previous=document.documentElement.lang;
  document.documentElement.lang='tr';
  try {
   c.agentNames.set([
    {id:'public',name:'Public',enabled:true,dataClassification:'PUBLIC',effectiveDataClassification:'PUBLIC',protectionMode:'NONE'},
    {id:'internal',name:'Internal',enabled:true,dataClassification:'INTERNAL',effectiveDataClassification:'INTERNAL',protectionMode:'STANDARD'},
    {id:'strict',name:'Strict',enabled:true,dataClassification:'CONFIDENTIAL',effectiveDataClassification:'CONFIDENTIAL',protectionMode:'STRICT'},
    {id:'masked',name:'Masked',enabled:true,dataClassification:'PUBLIC',effectiveDataClassification:'PUBLIC',protectionMode:'STANDARD'},
   ]);
   c.chooseAgent('public');
   expect(c.agentProtectionLabel()).toContain('kişisel veya gizli bilgi girmeyin');
   c.chooseAgent('internal');
   expect(c.agentProtectionLabel()).toBe('Kurum verileri için normal NextShield filtresi etkin.');
   expect(c.classificationTone(c.agentEffectiveClass()).background).toBe('#fef3c7');
   c.chooseAgent('strict');
   expect(c.agentProtectionLabel()).toContain('Kişisel veriler için üst düzey NextShield koruması etkin.');
   c.chooseAgent('masked');
   expect(c.agentProtectionLabel()).not.toContain('kapalı');
  } finally {document.documentElement.lang=previous;}
 });
 it('uses red only when the server declares the active agent mode public',()=>{
  const {f}=setup(true), c=f.componentInstance;
  c.agentNames.set([
   {id:'public-review',name:'Public',enabled:true,dataClassification:'PUBLIC',effectiveDataClassification:'PUBLIC'},
   {id:'strict-review',name:'Strict',enabled:true,dataClassification:'PUBLIC',effectiveDataClassification:'CONFIDENTIAL'},
  ]);
  c.chooseAgent('public-review');
  expect(c.classificationTone(c.agentEffectiveClass()).background).toBe('#fee2e2');
  c.chooseAgent('strict-review');
  expect(c.classificationTone(c.agentEffectiveClass()).background).toBe('#dcfce7');
 });
});

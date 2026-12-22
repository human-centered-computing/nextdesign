import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { of, Subject, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AiChatComponent } from './ai-chat.component';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';

describe('NextAI chat',()=>{
 const api={get:vi.fn(),post:vi.fn()};const auth={hasPermission:vi.fn()};
 const provider={id:'local-llm',name:'Local Qwen',enabled:true,local:true};
 const result={text:'Hello',modelId:'qwen',connectionId:'local',requestId:'request-1',requiresHumanReview:true,verified:false,executedActions:[]};
 beforeEach(()=>{vi.clearAllMocks();api.get.mockReturnValue(of([provider,{...provider,id:'disabled',name:'Unavailable endpoint',enabled:false}]));api.post.mockReturnValue(of(result));auth.hasPermission.mockReturnValue(true);TestBed.configureTestingModule({imports:[AiChatComponent],providers:[{provide:ApiClient,useValue:api},{provide:AuthService,useValue:auth},{provide:I18nService,useValue:{translate:(k:string)=>k}}]});});
 function setup(){const f=TestBed.createComponent(AiChatComponent);f.detectChanges();f.componentInstance.providerId='local-llm';return f;}
 it('keeps unavailable provider entries in the full workspace without sending to them',()=>{
  const f=TestBed.createComponent(AiChatComponent);f.detectChanges();
  expect([...f.nativeElement.querySelectorAll('.controls select option')].map((el:HTMLOptionElement)=>el.value)).toEqual(['','local-llm','disabled']);
  const c=f.componentInstance;c.selectProvider('disabled');c.text='Synthetic';c.send();
  expect(api.post).not.toHaveBeenCalled();
 });
 it('keeps drafts, provider controls and risk notices when switching reading modes',async()=>{
  const f=setup();const c=f.componentInstance;
  c.text='Gönderilmemiş deneme';c.error.set('Kritik hata');
  f.componentRef.setInput('detailed',false);f.detectChanges();await f.whenStable();f.detectChanges();
  const field=f.nativeElement.querySelector('#nextai-message') as HTMLTextAreaElement;
  expect(field.value).toBe('Gönderilmemiş deneme');
  expect(f.nativeElement.querySelector('.provider-grid').hidden).toBe(true);
  expect(f.nativeElement.querySelector('.controls select')).not.toBeNull();
  expect(f.nativeElement.querySelector('[role="alert"]').textContent).toContain('Kritik hata');
  f.componentRef.setInput('detailed',true);f.detectChanges();await f.whenStable();
  expect(f.nativeElement.querySelector('#nextai-message')).toBe(field);
  expect(f.nativeElement.querySelector('.provider-grid').hidden).toBe(false);
  expect(c.providerId).toBe('local-llm');
  expect(api.post).not.toHaveBeenCalled();
 });
 it('lets the user choose an agent, but not its data class, in the compact panel',async()=>{
  api.get.mockImplementation((path:string)=>of(path==='nextai/agents/available'?{
   reviewer:{name:'Reviewer',enabled:true,dataClassification:'INTERNAL',effectiveDataClassification:'INTERNAL',protectionMode:'STANDARD'},
   absent:{name:'Unavailable',enabled:true,dataClassification:'CONFIDENTIAL',effectiveDataClassification:'CONFIDENTIAL',protectionMode:'STRICT_UNAVAILABLE'}
  }:[]));
  const f=TestBed.createComponent(AiChatComponent);f.componentRef.setInput('compact',true);
  f.detectChanges();await f.whenStable();
  expect(f.nativeElement.querySelector('#nexthumanai-data-class')).toBeNull();
  expect(f.nativeElement.querySelector('.controls select')).toBeNull();
  const c=f.componentInstance;c.chooseAgent('absent');c.text='Synthetic';c.send();
  expect(api.post).not.toHaveBeenCalled();
  c.chooseAgent('reviewer');f.detectChanges();await f.whenStable();
  const message=f.nativeElement.querySelector('#nexthumanai-message') as HTMLTextAreaElement;
  expect((message.closest('.nd-clipboard-field') as HTMLElement)?.style.backgroundColor).toBe('rgb(254, 243, 199)');
  c.send();
  expect(api.post.mock.calls[0]?.[0]).toBe('nextai/agents/reviewer/generate');
  expect(api.post.mock.calls[0]?.[1]).not.toHaveProperty('dataClassification');
 });
 it('sends conversation context and displays escaped plain text with provenance',()=>{const f=setup(),c=f.componentInstance;c.text='Hello';c.send();c.text='What did I say?';c.send();expect(api.post.mock.calls[1][1].text).toContain('Hello');expect(api.post.mock.calls[1][1].text).toContain('assistant');expect(c.messages()).toHaveLength(4);f.detectChanges();expect(f.nativeElement.textContent).toContain('request-1');});
 it('prevents duplicate sends while waiting',()=>{const c=setup().componentInstance;api.post.mockReturnValue(new Subject());c.text='Hello';c.send();c.send();c.clear();expect(api.post).toHaveBeenCalledTimes(1);expect(c.busy()).toBe(true);});
 it('preserves the message and history on service failure for retry',()=>{const c=setup().componentInstance;api.post.mockReturnValue(throwError(()=>new HttpErrorResponse({status:503})));c.text='Keep me';c.send();expect(c.text).toBe('Keep me');expect(c.messages()).toEqual([]);expect(c.error()).toContain('unavailable');});
 it('denies sending without create permission and confidential data to external providers',()=>{const c=setup().componentInstance;c.text='secret';auth.hasPermission.mockReturnValue(false);c.send();auth.hasPermission.mockReturnValue(true);c.providers.set([{...provider,local:false}]);c.classification='CONFIDENTIAL';c.send();expect(api.post).not.toHaveBeenCalled();});
 it('refuses oversized context without silently discarding messages',()=>{const c=setup().componentInstance;c.text='x'.repeat(12500);c.send();expect(api.post).not.toHaveBeenCalled();expect(c.error()).toContain('limit');});
 it('rejects responses that do not satisfy human review contract',()=>{const c=setup().componentInstance;api.post.mockReturnValue(of({...result,verified:true}));c.text='Hello';c.send();expect(c.messages()).toEqual([]);expect(c.text).toBe('Hello');});
 it('clears context for a new conversation',()=>{const c=setup().componentInstance;c.text='Hello';c.send();c.clear();expect(c.messages()).toEqual([]);expect(c.text).toBe('');});
});

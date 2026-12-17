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
 beforeEach(()=>{vi.clearAllMocks();api.get.mockReturnValue(of([provider,{...provider,id:'disabled',enabled:false}]));api.post.mockReturnValue(of(result));auth.hasPermission.mockReturnValue(true);TestBed.configureTestingModule({imports:[AiChatComponent],providers:[{provide:ApiClient,useValue:api},{provide:AuthService,useValue:auth},{provide:I18nService,useValue:{translate:(k:string)=>k}}]});});
 function setup(){const f=TestBed.createComponent(AiChatComponent);f.detectChanges();f.componentInstance.providerId='local-llm';return f;}
 it('hides disabled entries only in the compact NextHumanAI panel',()=>{
  api.get.mockReturnValue(of([provider, {...provider,id:'disabled',name:'Unavailable endpoint',enabled:false}]));
  for(const compact of [false,true]){
   const f=TestBed.createComponent(AiChatComponent);
   f.componentRef.setInput('compact',compact);f.detectChanges();
   expect(f.componentInstance.providerId).toBe('');
   expect([...f.nativeElement.querySelectorAll('.controls select option')].map((el:HTMLOptionElement)=>el.value)).toEqual(compact?['','local-llm']:['','local-llm','disabled']);
   f.componentInstance.selectProvider('disabled');expect(f.componentInstance.providerId).toBe(compact?'':'disabled');
   f.componentInstance.providerId='disabled';f.componentInstance.text='Synthetic';f.componentInstance.send();
   expect(api.post).not.toHaveBeenCalled();
   f.destroy();
  }
 });
 it('uses a labeled colored classification combobox only in the compact panel',async()=>{
  const f=TestBed.createComponent(AiChatComponent);
  f.componentRef.setInput('compact',true);
  f.detectChanges();await f.whenStable();
  const combo=f.nativeElement.querySelector('#nexthumanai-data-class') as HTMLSelectElement;
  const message=f.nativeElement.querySelector('#nexthumanai-message') as HTMLTextAreaElement;
  expect(f.nativeElement.querySelector('label[for="nexthumanai-data-class"]').textContent).toContain('classification');
  expect(combo.value).toBe('CONFIDENTIAL');
  expect(combo.getAttribute('data-class')).toBe('CONFIDENTIAL');
  expect(combo.style.backgroundColor).toBe('rgb(220, 252, 231)');
  expect(message.style.backgroundColor).toBe(combo.style.backgroundColor);
  expect([...combo.options].map(option=>option.value)).toEqual(['PUBLIC','INTERNAL','CONFIDENTIAL']);
  combo.value='INTERNAL';combo.dispatchEvent(new Event('change'));f.detectChanges();await f.whenStable();
  expect(f.componentInstance.classification).toBe('INTERNAL');
  expect(combo.getAttribute('data-class')).toBe('INTERNAL');
  expect(combo.style.backgroundColor).toBe('rgb(254, 243, 199)');
  expect(message.style.backgroundColor).toBe(combo.style.backgroundColor);
  f.componentInstance.busy.set(true);f.detectChanges();await f.whenStable();
  expect(combo.disabled).toBe(true);
  expect(api.post).not.toHaveBeenCalled();
 });
 it('sends conversation context and displays escaped plain text with provenance',()=>{const f=setup(),c=f.componentInstance;c.text='Hello';c.send();c.text='What did I say?';c.send();expect(api.post.mock.calls[1][1].text).toContain('Hello');expect(api.post.mock.calls[1][1].text).toContain('assistant');expect(c.messages()).toHaveLength(4);f.detectChanges();expect(f.nativeElement.textContent).toContain('request-1');});
 it('prevents duplicate sends while waiting',()=>{const c=setup().componentInstance;api.post.mockReturnValue(new Subject());c.text='Hello';c.send();c.send();c.clear();expect(api.post).toHaveBeenCalledTimes(1);expect(c.busy()).toBe(true);});
 it('preserves the message and history on service failure for retry',()=>{const c=setup().componentInstance;api.post.mockReturnValue(throwError(()=>new HttpErrorResponse({status:503})));c.text='Keep me';c.send();expect(c.text).toBe('Keep me');expect(c.messages()).toEqual([]);expect(c.error()).toContain('unavailable');});
 it('denies sending without create permission and confidential data to external providers',()=>{const c=setup().componentInstance;c.text='secret';auth.hasPermission.mockReturnValue(false);c.send();auth.hasPermission.mockReturnValue(true);c.providers.set([{...provider,local:false}]);c.classification='CONFIDENTIAL';c.send();expect(api.post).not.toHaveBeenCalled();});
 it('refuses oversized context without silently discarding messages',()=>{const c=setup().componentInstance;c.text='x'.repeat(12500);c.send();expect(api.post).not.toHaveBeenCalled();expect(c.error()).toContain('limit');});
 it('rejects responses that do not satisfy human review contract',()=>{const c=setup().componentInstance;api.post.mockReturnValue(of({...result,verified:true}));c.text='Hello';c.send();expect(c.messages()).toEqual([]);expect(c.text).toBe('Hello');});
 it('clears context for a new conversation',()=>{const c=setup().componentInstance;c.text='Hello';c.send();c.clear();expect(c.messages()).toEqual([]);expect(c.text).toBe('');});
});

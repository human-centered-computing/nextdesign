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
 it('requires explicit provider choice and filters disabled providers',()=>{const f=TestBed.createComponent(AiChatComponent);f.detectChanges();expect(f.componentInstance.providerId).toBe('');expect(f.componentInstance.providers()).toEqual([provider]);});
 it('sends conversation context and displays escaped plain text with provenance',()=>{const f=setup(),c=f.componentInstance;c.text='Hello';c.send();c.text='What did I say?';c.send();expect(api.post.mock.calls[1][1].text).toContain('Hello');expect(api.post.mock.calls[1][1].text).toContain('assistant');expect(c.messages()).toHaveLength(4);f.detectChanges();expect(f.nativeElement.textContent).toContain('request-1');});
 it('prevents duplicate sends while waiting',()=>{const c=setup().componentInstance;api.post.mockReturnValue(new Subject());c.text='Hello';c.send();c.send();c.clear();expect(api.post).toHaveBeenCalledTimes(1);expect(c.busy()).toBe(true);});
 it('preserves the message and history on service failure for retry',()=>{const c=setup().componentInstance;api.post.mockReturnValue(throwError(()=>new HttpErrorResponse({status:503})));c.text='Keep me';c.send();expect(c.text).toBe('Keep me');expect(c.messages()).toEqual([]);expect(c.error()).toContain('unavailable');});
 it('denies sending without create permission and confidential data to external providers',()=>{const c=setup().componentInstance;c.text='secret';auth.hasPermission.mockReturnValue(false);c.send();auth.hasPermission.mockReturnValue(true);c.providers.set([{...provider,local:false}]);c.classification='CONFIDENTIAL';c.send();expect(api.post).not.toHaveBeenCalled();});
 it('refuses oversized context without silently discarding messages',()=>{const c=setup().componentInstance;c.text='x'.repeat(12500);c.send();expect(api.post).not.toHaveBeenCalled();expect(c.error()).toContain('limit');});
 it('rejects responses that do not satisfy human review contract',()=>{const c=setup().componentInstance;api.post.mockReturnValue(of({...result,verified:true}));c.text='Hello';c.send();expect(c.messages()).toEqual([]);expect(c.text).toBe('Hello');});
 it('clears context for a new conversation',()=>{const c=setup().componentInstance;c.text='Hello';c.send();c.clear();expect(c.messages()).toEqual([]);expect(c.text).toBe('');});
 it('displays provider name and internal/external scope before answer and formats standard errors',()=>{const f=setup(),c=f.componentInstance;c.text='Hi';c.send();f.detectChanges();const badge=f.nativeElement.querySelector('.meta-badge');expect(badge?.textContent).toContain('Local Qwen');expect(badge?.textContent).toContain('scopeInternal');api.post.mockReturnValue(throwError(()=>new HttpErrorResponse({status:503,error:{error:'connection_unavailable'}})));c.text='Retry';c.send();expect(c.error()).toContain('errorPrefix');expect(c.error()).toContain('Local Qwen');expect(c.error()).toContain('connection_unavailable');});
});

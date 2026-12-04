import { TestBed } from '@angular/core/testing';
import { afterEach,beforeEach,describe,it,expect,vi } from 'vitest';
import { of, Subject, throwError } from 'rxjs';
import { VoiceAIComponent } from './voice-ai.component';
import { NextAIService } from './nextai.service';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
describe('Central local response assistance',()=>{
 const local={id:'local-llm',name:'Local Qwen',local:true,enabled:true};
 const response={draft:'Synthetic proposed reply.',model:'qwen',connectionId:'local',requestId:'r',requiresHumanReview:true,verified:false,executedActions:[]};
 const api={providers:vi.fn(),suggest:vi.fn()};const auth={hasPermission:vi.fn()};
 beforeEach(()=>{vi.clearAllMocks();api.providers.mockReturnValue(of([local]));api.suggest.mockReturnValue(of(response));auth.hasPermission.mockReturnValue(true);TestBed.configureTestingModule({imports:[VoiceAIComponent],providers:[{provide:NextAIService,useValue:api},{provide:AuthService,useValue:auth},{provide:I18nService,useValue:{translate:(key:string)=>key,language:()=> 'tr'}}]});});
 afterEach(()=>TestBed.resetTestingModule());
 function fixture(){const f=TestBed.createComponent(VoiceAIComponent);f.componentRef.setInput('text','Synthetic feedback requiring a reply.');f.detectChanges();return f;}
 it('requires explicit local selection and excludes disabled/external routes',()=>{api.providers.mockReturnValue(of([local,{...local,id:'cloud',local:false},{...local,id:'disabled',enabled:false}]));const f=fixture();const c=f.componentInstance;expect(c.providers()).toEqual([local]);c.generate();expect(api.suggest).not.toHaveBeenCalled();expect(f.nativeElement.querySelector('button').disabled).toBe(true);});
 it('does not send when no local provider is configured',()=>{api.providers.mockReturnValue(of([]));const f=fixture();f.componentInstance.generate();expect(api.suggest).not.toHaveBeenCalled();expect(f.nativeElement.textContent).toContain('ai.response.empty');});
 it('never emits until human selection and clears a draft when context changes',()=>{const f=fixture();const c=f.componentInstance;c.providerId=local.id;const emit=vi.spyOn(c.draft,'emit');c.generate();expect(api.suggest).toHaveBeenCalledWith(c.text,'tr',local.id);expect(emit).not.toHaveBeenCalled();c.use();expect(emit).toHaveBeenCalledWith(response.draft);f.componentRef.setInput('text','Another unrelated feedback context.');expect(c.suggestion()).toBe('');expect(c.provenance()).toBeNull();});
 it('blocks generation without create permission',()=>{auth.hasPermission.mockReturnValue(false);const c=fixture().componentInstance;c.providerId=local.id;c.generate();expect(api.suggest).not.toHaveBeenCalled();});
 it('rejects stale in-flight results even if the original text is restored',()=>{const pending=new Subject();api.suggest.mockReturnValue(pending);const c=fixture().componentInstance;c.providerId=local.id;const source=c.text;c.generate();c.text='Changed input';c.text=source;pending.next(response);pending.complete();expect(c.suggestion()).toBe('');expect(c.pending()).toBe(false);});
 it('blocks duplicate sends and retains input on gateway failure',()=>{const pending=new Subject();api.suggest.mockReturnValue(pending);const c=fixture().componentInstance;c.providerId=local.id;c.generate();c.generate();expect(api.suggest).toHaveBeenCalledTimes(1);pending.error(new Error('unavailable'));expect(c.text).toContain('Synthetic feedback');expect(c.pending()).toBe(false);expect(c.error()).toBeTruthy();});
 it('rejects unsafe, empty or malformed result contracts',()=>{const c=fixture().componentInstance;c.providerId=local.id;for(const invalid of [{...response,verified:true},{...response,requiresHumanReview:false},{...response,executedActions:['action']},{...response,executedActions:undefined},{...response,draft:' '}]){api.suggest.mockReturnValue(of(invalid));c.generate();expect(c.suggestion()).toBe('');expect(c.error()).toBeTruthy();}});
 it('reloads after catalog failure and clears a draft on destination change',()=>{api.providers.mockReturnValue(throwError(()=>new Error('offline')));const c=fixture().componentInstance;expect(c.error()).toBeTruthy();api.providers.mockReturnValue(of([local]));c.load();c.providerId=local.id;c.generate();expect(c.suggestion()).toBe(response.draft);c.providerId='';c.clear();expect(c.suggestion()).toBe('');});
 it('rejects oversized context before any generation request',()=>{const c=fixture().componentInstance;c.providerId=local.id;c.text='a'.repeat(12000);c.generate();expect(api.suggest).not.toHaveBeenCalled();expect(c.error()).toBe('ai.response.limit');});
});

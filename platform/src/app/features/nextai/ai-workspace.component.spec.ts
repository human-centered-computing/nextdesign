import { TestBed } from '@angular/core/testing';
import { of, throwError, Subject } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AiWorkspaceComponent } from './ai-workspace.component';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';

describe('NextAI workspace',()=>{
 const api={get:vi.fn(),put:vi.fn(),post:vi.fn()};const auth={hasPermission:vi.fn()};
 const profile={name:'Analyst',instructions:'Explain uncertainty',routeId:'local-llm',dataClassification:'PUBLIC',maxOutputTokens:32,enabled:true};
 const settings={generationEnabled:true,externalEnabled:true,maxInputCharacters:16000,maxOutputTokens:8192};
 beforeEach(()=>{vi.clearAllMocks();auth.hasPermission.mockReturnValue(true);api.get.mockImplementation((path:string)=>of(path==='nextai/agents'?{analyst:profile}:path==='nextai/gateway/v1/providers'?[]:path==='nextai/settings'?settings:{providers:5,models:4,connections:8,agents:1,enabledRoutes:3,routes:[],generationEnabled:true}));TestBed.configureTestingModule({imports:[AiWorkspaceComponent],providers:[{provide:ApiClient,useValue:api},{provide:AuthService,useValue:auth},{provide:I18nService,useValue:{translate:(k:string)=>k,language:()=> 'en'}}]});});
 function fixture(section:string){const f=TestBed.createComponent(AiWorkspaceComponent);f.componentRef.setInput('section',section);f.detectChanges();return f;}
 it('shows dashboard values from the server',()=>{const f=fixture('Dashboard');expect(f.nativeElement.textContent).toContain('5');expect(f.componentInstance.dashboard()?.enabledRoutes).toBe(3);});
 it('does not mutate settings without management permission',()=>{auth.hasPermission.mockReturnValue(false);const f=fixture('Settings');f.componentInstance.saveSettings();expect(api.put).not.toHaveBeenCalled();expect(f.nativeElement.querySelector('fieldset').disabled).toBe(true);});
 it('shows mandatory external shielding and saves only the institution local masking choice',()=>{const f=fixture('Settings');const c=f.componentInstance;expect(f.nativeElement.textContent).toContain('ai.workspace.externalMaskingMandatory');c.settings!.localMaskingEnabled=true;api.put.mockReturnValue(of({...settings,localMaskingEnabled:true}));c.saveSettings();expect(api.put).toHaveBeenCalledWith('nextai/settings',{...settings,localMaskingEnabled:true});});
 it('saves settings and retains edits on errors',()=>{const f=fixture('Settings');const c=f.componentInstance;api.put.mockReturnValue(throwError(()=>new Error('unavailable')));c.settings!.generationEnabled=false;c.saveSettings();expect(c.settings?.generationEnabled).toBe(false);expect(c.error()).toBeTruthy();api.put.mockReturnValue(of({...settings,generationEnabled:false}));c.saveSettings();expect(c.notice()).toBeTruthy();});
 it('creates disabled agent profiles and saves stable IDs',()=>{const c=fixture('Agents').componentInstance;expect(c.agent.enabled).toBe(false);c.routes.set([{id:'local-llm',name:'Local',modelId:'qwen',connectionId:'local',enabled:true,local:true}]);c.agentId='analyst';c.agent={...profile};api.put.mockReturnValue(of(profile));c.saveAgent();expect(api.put).toHaveBeenCalledWith('nextai/agents/analyst',{...profile,description:''});expect(c.editing).toBe(true);});
 it('runs only a saved enabled profile and blocks duplicate requests',()=>{const c=fixture('Agents').componentInstance;c.selectAgent('analyst',profile);c.input='Synthetic input';c.agent.instructions='Unsaved edit';c.runAgent();expect(api.post).not.toHaveBeenCalled();c.agent.instructions=profile.instructions;const pending=new Subject();api.post.mockReturnValue(pending);c.runAgent();c.runAgent();expect(api.post).toHaveBeenCalledTimes(1);expect(api.post).toHaveBeenCalledWith('nextai/agents/analyst/generate',{text:'Synthetic input'});pending.next({text:'Draft',modelId:'qwen',connectionId:'local',requestId:'r',requiresHumanReview:true,verified:false,executedActions:[]});expect(c.result()?.text).toBe('Draft');});
 it('preserves input when generation fails or returns an invalid action contract',()=>{const c=fixture('Agents').componentInstance;c.selectAgent('analyst',profile);c.input='Keep this input';api.post.mockReturnValue(of({text:'Invalid',requiresHumanReview:false,verified:true,executedActions:['action']}));c.runAgent();expect(c.result()).toBeNull();expect(c.error()).toBeTruthy();expect(c.input).toBe('Keep this input');});
 it('does not run without create permission',()=>{const c=fixture('Agents').componentInstance;c.selectAgent('analyst',profile);c.input='Input';auth.hasPermission.mockImplementation((permission:string)=>permission==='nextai.manage');c.runAgent();expect(api.post).not.toHaveBeenCalled();});
 it('shows durable usage measurements and persistence warnings',()=>{api.get.mockReturnValue(of({usage:{requests:1,successes:1,failures:0,latencyMs:5,inputCharacters:10,outputCharacters:20,since:'2026-12-05T00:00:00Z',recent:[]},persisted:false,billingVerified:false,scope:'gateway'}));const f=fixture('Usage');expect(f.nativeElement.querySelector('[role=alert]').textContent).toContain('persistenceWarning');expect(f.nativeElement.textContent).toContain('usageHint');});
 it('shows load errors and can recover by refresh',()=>{api.get.mockReturnValue(throwError(()=>new Error('offline')));const c=fixture('Dashboard').componentInstance;expect(c.error()).toBeTruthy();api.get.mockReturnValue(of({providers:0,models:0,connections:0,agents:0,enabledRoutes:0,routes:[],generationEnabled:true}));c.load();expect(c.error()).toBe('');expect(c.loading()).toBe(false);});
 it('takes a NextID person UUID and full group path from directory choices without saving automatically',()=>{
  const c=fixture('Agents').componentInstance;
  const id='11111111-2222-3333-4444-555555555555',path='/Institution/Research';
  api.get.mockImplementation((endpoint:string)=>of(endpoint.endsWith('/search')
   ? [{id,username:'analyst.sample',displayName:'Sample Analyst'},{id:'invalid',username:'irrelevant'}]
   : [{id:'group-id',path},{id:'invalid',path:'not-a-path'}]));
  c.userQuery='an';c.searchPeople();c.loadGroups();
  expect(api.get).toHaveBeenCalledWith('nextrole/users/search',expect.objectContaining({params:{query:'an'}}));
  expect(api.get).toHaveBeenCalledWith('nextrole/groups',expect.objectContaining({context:expect.anything()}));
  expect(c.people().map(x=>x.value)).toEqual([id]);
  expect(c.groups().map(x=>x.value)).toEqual([path]);
  c.chooseGrant('allowedSubjects',id);c.chooseGrant('allowedSubjects',id);
  c.chooseGrant('allowedGroups',path);
  expect(c.grantsChanged()).toBe(true);
  expect(c.agent.allowedSubjects).toEqual([id]);
  expect(c.agent.allowedGroups).toEqual([path]);
  expect(api.put).not.toHaveBeenCalled();
  c.routes.set([{id:'local-llm',name:'Local',modelId:'qwen',connectionId:'local',enabled:true,local:true}]);
  c.agent={...profile,...c.agent,name:profile.name,instructions:profile.instructions,routeId:profile.routeId};c.agentId='analyst';
  api.put.mockReturnValue(of(c.agent));c.saveAgent();
  expect(api.put).toHaveBeenCalledWith('nextai/agents/analyst',expect.objectContaining({allowedSubjects:[id],allowedGroups:[path]}));
  expect(c.grantsChanged()).toBe(false);
 });
 it('keeps existing grants on directory denial and never looks up without read permission',()=>{
  const c=fixture('Agents').componentInstance;
  c.selectAgent('analyst',{...profile,allowedGroups:['/Institution/Existing']});
  auth.hasPermission.mockImplementation((permission:string)=>permission==='nextai.manage');
  api.get.mockClear();c.userQuery='an';c.searchPeople();c.loadGroups();
  expect(api.get).not.toHaveBeenCalled();
  auth.hasPermission.mockReturnValue(true);api.get.mockReturnValue(throwError(()=>({status:403})));c.loadGroups();
  expect(c.groupError()).toBe('denied');
  expect(c.canReadDirectory()).toBe(false);
  c.loadGroups();
  expect(api.get).toHaveBeenCalledTimes(1);
  expect(c.agent.allowedGroups).toEqual(['/Institution/Existing']);
  expect(api.put).not.toHaveBeenCalled();
 });
 it('ignores stale person results after a new search',()=>{
  const c=fixture('Agents').componentInstance;const first=new Subject<unknown[]>(),second=new Subject<unknown[]>();
  api.get.mockReturnValueOnce(first).mockReturnValueOnce(second);
  c.userQuery='first';c.searchPeople();c.userQuery='second';c.resetUserLookup();c.searchPeople();
  second.next([{id:'11111111-2222-3333-4444-555555555555',username:'second'}]);
  first.next([{id:'99999999-2222-3333-4444-555555555555',username:'first'}]);
  expect(c.people().map(x=>x.label)).toEqual(['second']);
 });

});

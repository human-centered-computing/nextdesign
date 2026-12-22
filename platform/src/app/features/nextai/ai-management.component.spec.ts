import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AiManagementComponent } from './ai-management.component';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';

describe('NextAI management',()=>{
 const api={get:vi.fn(),put:vi.fn(),post:vi.fn()};const auth={hasPermission:vi.fn()};
 beforeEach(()=>{vi.clearAllMocks();api.get.mockImplementation((path:string)=>of(path==='nextai/dashboard'?{providers:0,models:0,connections:0,agents:0,enabledRoutes:0,routes:[],generationEnabled:true}:{}));auth.hasPermission.mockReturnValue(true);TestBed.configureTestingModule({imports:[AiManagementComponent],providers:[{provide:ApiClient,useValue:api},{provide:AuthService,useValue:auth},{provide:I18nService,useValue:{translate:(k:string)=>k,language:()=> 'en'}}]});});
 it('loads registries and enables all sections',()=>{const fixture=TestBed.createComponent(AiManagementComponent);fixture.detectChanges();expect(api.get).toHaveBeenCalledTimes(4);expect(fixture.componentInstance.loading()).toBe(false);const disabled=Array.from(fixture.nativeElement.querySelectorAll('nav button:disabled')) as HTMLButtonElement[];expect(disabled).toHaveLength(0);});
 it('routes hub shortcuts to the existing controls without enabling or contacting a provider',()=>{
  const fixture=TestBed.createComponent(AiManagementComponent);
  fixture.detectChanges();
  const buttons=Array.from(fixture.nativeElement.querySelectorAll('.control-hub-actions button')) as HTMLButtonElement[];
  expect(buttons.map(b=>b.textContent?.trim())).toEqual(['Find local models','Manage and test connections','Manage module agents']);
  const management=fixture.componentInstance;
  buttons[0].click();expect(management.tab()).toBe('Discovery');
  management.selectTab('Dashboard');
  buttons[1].click();expect(management.tab()).toBe('Connections');
  management.selectTab('Dashboard');
  buttons[2].click();expect(management.tab()).toBe('Agents');
  expect(api.put).not.toHaveBeenCalled();
  expect(api.post).not.toHaveBeenCalled();
 });
 it('cannot mutate or test without management permission',()=>{auth.hasPermission.mockReturnValue(false);const fixture=TestBed.createComponent(AiManagementComponent);fixture.detectChanges();fixture.componentInstance.save();fixture.componentInstance.test();expect(api.put).not.toHaveBeenCalled();expect(api.post).not.toHaveBeenCalled();expect(fixture.nativeElement.querySelector('form')).toBeNull();});
 it('saves connection references and handles unhealthy results',()=>{const c=TestBed.createComponent(AiManagementComponent).componentInstance;c.selectTab('Connections');c.id='primary';c.connection={...c.connection,name:'Primary',providerId:'openai',secretRef:'NEXTAI_SECRET_OPENAI'};api.put.mockReturnValue(of({}));c.save();expect(api.put).toHaveBeenCalledWith('nextai/connections/primary',expect.objectContaining({secretRef:'NEXTAI_SECRET_OPENAI',approved:false,enabled:false}));api.post.mockReturnValue(of({healthy:false,code:'connection_unavailable',latencyMs:3,checkedAt:'synthetic'}));c.testModel='model';c.test();expect(c.health()?.healthy).toBe(false);expect(c.busy()).toBe(false);});
 it('shows readiness on the connection row and opens the editor only on demand',()=>{
  const fixture=TestBed.createComponent(AiManagementComponent);
  fixture.detectChanges();
  const c=fixture.componentInstance;
  c.selectTab('Connections');
  c.connections.set({demo:{...c.emptyConnection(),name:'Gemini Demo'}});
  c.prerequisites.set([{name:'Gemini Demo',type:'API',state:'BLOCKED',missing:['API_KEY']}]);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('form')).toBeNull();
  const row=fixture.nativeElement.querySelector('.connection-record');
  expect(row.textContent).toContain('API key');
  expect(row.textContent).toContain('Action needed');
  row.click();
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('form')).not.toBeNull();
  c.reset();
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('form')).toBeNull();
 });
 it('prefills an existing local provider without enabling or approving a new connection',()=>{
  const c=TestBed.createComponent(AiManagementComponent).componentInstance;
  c.selectTab('Connections');
  c.providers.set({local:{name:'Local',type:'LOCAL',enabled:true}});
  c.connections.set({example:{...c.emptyConnection(),name:'Existing'}});
  c.startNew();c.chooseTransport('LOCAL');c.suggestId('Example');
  expect(c.connection).toMatchObject({type:'LOCAL',providerId:'local',approved:false,enabled:false,secretRef:''});
  expect(c.id).toBe('example-2');
  c.connectionQuery='nonexistent';
  expect(c.filteredConnections()).toEqual([]);
 });
 it('scans local AIs on demand and prepares a disabled unapproved connection',()=>{
  const fixture=TestBed.createComponent(AiManagementComponent);
  fixture.detectChanges();
  const c=fixture.componentInstance;
  c.providers.set({local:{name:'Local',type:'LOCAL',enabled:true}});
  c.selectTab('Discovery');
  api.post.mockReturnValue(of({
   platform:'Linux (aarch64)',inDocker:true,scannedAt:'2026-12-16T10:50:00Z',
   items:[
    {id:'ollama-host',name:'Ollama',kind:'local_http',runtime:'Ollama',endpoint:'http://host.docker.internal:11434/api/chat',reachable:true,apiCapable:true,models:['qwen3:8b'],note:'ready_to_register'},
    {id:'claude-desktop',name:'Claude Desktop',kind:'desktop_app',runtime:'Claude Desktop',endpoint:'',reachable:true,apiCapable:false,models:[],note:'desktop_app_no_local_api'}
   ],
   inventory:{configuredTargets:1,models:[]}
  }));
  c.scanLocalAi();
  fixture.detectChanges();
  expect(api.post).toHaveBeenCalledWith('nextai/discovery/scan',{});
  expect(fixture.nativeElement.textContent).toContain('Ollama');
  expect(fixture.nativeElement.textContent).toContain('Claude Desktop');
  c.prepareDiscoveredConnection(c.scanReport()!.items[0]);
  expect(c.tab()).toBe('Connections');
  expect(c.connection).toMatchObject({type:'LOCAL',providerId:'local',name:'Ollama',endpoint:'http://host.docker.internal:11434/api/chat',enabled:false,approved:false});
 });
 it('shows load failures',()=>{api.get.mockReturnValue(throwError(()=>new Error('unavailable')));const fixture=TestBed.createComponent(AiManagementComponent);fixture.detectChanges();expect(fixture.nativeElement.querySelector('[role=alert]')).not.toBeNull();});
});

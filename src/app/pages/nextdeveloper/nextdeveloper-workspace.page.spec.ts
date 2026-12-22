import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { afterEach, describe, expect, it } from 'vitest';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextDeveloperWorkspacePage, savedStudioStep, addDesignComparisonOutline } from './nextdeveloper-workspace.page';

afterEach(()=>{sessionStorage.removeItem('nextlife.workspace.detail-mode');TestBed.resetTestingModule();});
describe('NextDeveloper workspace',()=>{
  it('adds optional comparison headings without truncating, duplicating or replacing existing notes',()=>{
    const old='Korunacak mevcut not';
    const next=addDesignComparisonOutline(old,true);
    expect(next.startsWith(old+'\n\n')).toBe(true);
    expect(next).toContain('Yazılımsız süreç seçeneği:');
    expect(next).toContain('Yazılım seçeneği:');
    expect(next).toContain('ortak kabul kanıtı');
    expect(addDesignComparisonOutline(next,false)).toBe(next);
    expect(addDesignComparisonOutline('x'.repeat(4000),true)).toBe('x'.repeat(4000));
  });

  it('opens at the actual saved stage, including Request',()=>{
    expect(savedStudioStep('REQUEST')).toBe(0);
    expect(savedStudioStep('ANALYSIS')).toBe(1);
    expect(savedStudioStep('RELEASE')).toBe(6);
    expect(savedStudioStep(undefined)).toBe(0);
  });
  it('keeps preview navigation separate and saves only the selected project with its version',async()=>{
    const fixture=TestBed.configureTestingModule({imports:[NextDeveloperWorkspacePage],providers:[
      provideRouter([]),provideHttpClient(),provideHttpClientTesting(),
      {provide:I18nService,useValue:{lang:signal('tr')}},
      {provide:AuthSessionService,useValue:{hasPermission:(id:string)=>['nextproject.update','nextproject.view','nextai.view','nextai.create'].includes(id)}}
    ]}).createComponent(NextDeveloperWorkspacePage);
    const c=fixture.componentInstance;
    const http=TestBed.inject(HttpTestingController);
    http.expectOne('/api/nextdeveloper/summary').flush({module:'nextdeveloper',taskCount:0});
    expect(c.toolsOpen()).toBe(true);
    const makeShortcut=()=>new KeyboardEvent('keydown',{code:'KeyA',altKey:true,shiftKey:true,cancelable:true});
    const shortcut=makeShortcut();
    c.onToolsShortcut(shortcut);
    expect(shortcut.defaultPrevented).toBe(true);
    expect(c.toolsOpen()).toBe(false);
    c.onToolsShortcut(new KeyboardEvent('keydown',{code:'KeyA',altKey:true,shiftKey:true,repeat:true}));
    expect(c.toolsOpen()).toBe(false);
    c.onToolsShortcut(makeShortcut());
    expect(c.toolsOpen()).toBe(true);
    c.entry.set('Sentetik görev');
    const detail=TestBed.inject(WorkspaceDetailService);
    detail.setMode('simple');fixture.detectChanges();
    const field=fixture.nativeElement.querySelector('#nextdeveloper-intent') as HTMLTextAreaElement;
    expect(field.value).toBe('Sentetik görev');
    expect(fixture.nativeElement.querySelector('.studio-flow').hidden).toBe(true);
    expect(fixture.nativeElement.querySelector('.studio-signal')).not.toBeNull();
    detail.setMode('detailed');fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#nextdeveloper-intent')).toBe(field);
    expect(fixture.nativeElement.querySelector('.studio-flow').hidden).toBe(false);
    detail.setMode('simple');fixture.detectChanges();
    expect(field.value).toBe('Sentetik görev');
    expect(c.toolsOpen()).toBe(true);
    const id='7e6ab924-413c-46f0-8cb4-62183ac8d911';
    http.expectOne('/api/nextproject/projects').flush([{id,title:'Sentetik Proje',stage:'REQUEST',stageVersion:0}]);
    await Promise.resolve();
    c.selectProject(id);
    c.step(1);c.step(0);c.step(1);
    expect(c.entry()).toBe('Sentetik görev');
    expect(c.savedStageLabel()).toBe('Talep');
    expect(c.viewedMatchesSaved()).toBe(false);
    const saveUrl='/api/nextproject/projects/'+id+'/stage';
    http.expectNone(saveUrl);
    const saved=c.saveStage();
    const put=http.expectOne({method:'PUT',url:saveUrl});
    expect(put.request.body).toEqual({stage:'ANALYSIS',expectedVersion:0});
    put.flush({projectId:id,stage:'ANALYSIS',stageVersion:1});
    await saved;
    expect(c.savedStageLabel()).toBe('Analiz');
    expect(c.viewedMatchesSaved()).toBe(true);
    expect(c.project()?.stageVersion).toBe(1);
    await c.openTool('nextlog');
    expect(c.selectedTool()).toBeNull();
    const endpoint='/api/nextai/gateway/v1/providers';
    const catalog=c.openTool('nextai');
    http.expectOne({url:endpoint,method:'GET'}).flush([{id:'local-example',name:'Local example',modelId:'example',local:true,enabled:true}]);
    await catalog;
    expect(c.toolRows()[0].title).toBe('Local example');
    http.expectNone(endpoint+'/local-example/generate');
    const test=c.testProvider('local-example');
    const generate=http.expectOne({url:endpoint+'/local-example/generate',method:'POST'});
    expect(generate.request.body.text).toBe('7 + 5 sonucunu rakam olarak yaz');
    expect(generate.request.body.dataClassification).toBe('PUBLIC');
    generate.flush({text:'12'});
    await test;
    expect(c.demoResult()).toEqual({text:'12',matches:true});
    http.verify();
  });
  const linkedId='fde6ff77-25e4-4fcf-8c06-f2718645df42';
  const otherId='df42c960-fe32-4e33-8ab6-436ac81bafb2';
  const path='/api/nextproject/projects';
  function linkedWorkspace(project:string,listed=false){
    const queryParamMap=convertToParamMap({project});
    const fixture=TestBed.configureTestingModule({imports:[NextDeveloperWorkspacePage],providers:[
      provideRouter([]),provideHttpClient(),provideHttpClientTesting(),
      {provide:ActivatedRoute,useValue:{snapshot:{data:{projectWorkspace:true},queryParamMap},paramMap:of(convertToParamMap({})),queryParamMap:of(queryParamMap)}},
      {provide:I18nService,useValue:{lang:signal('tr')}},
      {provide:AuthSessionService,useValue:{hasPermission:(id:string)=>['nextproject.view','nextproject.update','nextcode.view'].includes(id)}}
    ]}).createComponent(NextDeveloperWorkspacePage);
    const http=TestBed.inject(HttpTestingController);
    http.expectOne('/api/nextdeveloper/summary').flush({module:'nextdeveloper',taskCount:0});
    http.expectOne(path).flush([{id:otherId,title:'Başka sentetik proje',stage:'REQUEST',stageVersion:0},...(listed?[{id:project,title:'Dizindeki proje',executionMode:'SOFTWARE'}]:[])]);
    return {component:fixture.componentInstance,http,fixture};
  }
  it('opens a linked project missing from the directory page at its saved stage',async()=>{
    const {component,http}=linkedWorkspace(linkedId);
    await Promise.resolve();
    expect(component.project()).toBeUndefined();
    http.expectOne({method:'GET',url:path+'/'+linkedId})
      .flush({id:linkedId,title:'Bağlantıdaki sentetik proje',stage:'TEST',stageVersion:3});
    await Promise.resolve();
    expect(component.project()?.id).toBe(linkedId);
    expect(component.projects().map(p=>p.id)).toEqual([linkedId,otherId]);
    expect(component.view()).toBe(4);
    expect(component.isOpenWorkspace()).toBe(true);
    http.verify();
  });
  it('uses authorized detail over the list mode and saves the non-software service stage without a repository',async()=>{
    const {component,http,fixture}=linkedWorkspace(linkedId,true);
    await Promise.resolve();
    const route={id:linkedId,title:'Hizmet projesi',stage:'DESIGN',stageVersion:3,executionMode:'NON_SOFTWARE'};
    http.expectOne(path+'/'+linkedId).flush(route);
    await Promise.resolve();
    component.view.set(3);
    fixture.detectChanges();
    expect(component.stages().map(stage=>stage[0])).toEqual(['Talep ve görüşme','Analiz','Hizmet tasarımı','Hizmeti uygula','Doğrulama','İnsan onayı','Sonuç']);
    expect(fixture.nativeElement.querySelector('#nextdeveloper-implementation')).not.toBeNull();
    expect(fixture.nativeElement.textContent).not.toMatch(/NextCode|GitHub/);
    await component.openTool('nextcode');
    expect(component.selectedTool()).toBeNull();
    const saved=component.saveStage();
    const put=http.expectOne({method:'PUT',url:path+'/'+linkedId+'/stage'});
    expect(put.request.body).toEqual({stage:'DEVELOPMENT',expectedVersion:3});
    put.flush({projectId:linkedId,stage:'DEVELOPMENT',stageVersion:4});
    await saved;
    expect(component.savedStageLabel()).toBe('Hizmeti uygula');
    component.view.set(6);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Sonuç ve izleme notları');
    expect(fixture.nativeElement.textContent).not.toMatch(/NextCode|GitHub/);
    http.verify();
  });
  it.each(['UNDECIDED',undefined])('limits project mode %s to planning including direct late stage routes',async(executionMode)=>{
    const {component,http,fixture}=linkedWorkspace(linkedId);
    await Promise.resolve();
    http.expectOne(path+'/'+linkedId).flush({id:linkedId,title:'Planlanan proje',stage:'DESIGN',stageVersion:3,executionMode});
    await Promise.resolve();
    component.view.set(6);
    fixture.detectChanges();
    expect(component.activeStage()).toBe(2);
    expect(component.stages()).toHaveLength(3);
    expect(component.visibleTools().some(tool=>tool.id==='nextcode')).toBe(false);
    expect(fixture.nativeElement.textContent).not.toMatch(/NextCode|GitHub/);
    await component.saveStage();
    http.expectNone(path+'/'+linkedId+'/stage');
    http.verify();
  });
  it('retains software stages only after authorized mode is SOFTWARE',async()=>{
    const {component,http,fixture}=linkedWorkspace(linkedId);
    await Promise.resolve();
    http.expectOne(path+'/'+linkedId).flush({id:linkedId,title:'Yazılım projesi',stage:'RELEASE',stageVersion:4,executionMode:'SOFTWARE'});
    await Promise.resolve();
    fixture.detectChanges();
    expect(component.visibleTools().some(tool=>tool.id==='nextcode')).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('GitHub yayını');
    http.verify();
  });
  it.each([403,404])('keeps an unauthorized or missing link (%i) unselected',async(code)=>{
    const {component,http}=linkedWorkspace(linkedId);
    await Promise.resolve();
    http.expectOne(path+'/'+linkedId).flush(null,{status:code,statusText:'Unavailable'});
    await Promise.resolve();
    expect(component.project()).toBeUndefined();
    expect(component.isOpenWorkspace()).toBe(false);
    expect(component.savingMessage()).toContain('erişilemiyor');
    expect(component.projects().map(p=>p.id)).toEqual([otherId]);
    http.verify();
  });
  it('does not request or fall back for an invalid explicit project link',async()=>{
    const {component,http}=linkedWorkspace('not-a-project');
    await Promise.resolve();
    expect(component.project()).toBeUndefined();
    expect(component.isOpenWorkspace()).toBe(false);
    expect(component.savingMessage()).toContain('geçersiz');
    http.expectNone(req=>req.url.startsWith(path+'/'));
    http.verify();
  });
});

import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
});

import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { afterEach,describe,it,expect,vi } from 'vitest';
import { of, Subject } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { NextProjectPageComponent } from './nextproject-page.component';
import { NextProjectService, type Project, type SupportPlan } from './nextproject.service';

const project:Project={id:'project-a',title:'A synthetic project',problem:'An access problem',status:'DRAFT',
 baseline:'Baseline measurement',expected_benefit:'Expected outcome',stage:'ANALYSIS',stageVersion:2,executionMode:'NON_SOFTWARE',
 executionVersion:3,ownerLabel:'Operations team',nextVoiceEvidence:[{id:'evidence-a',sourceVersion:2,createdAt:'2026-12-22T00:00:00Z'}]};
const support:SupportPlan={projectId:project.id,version:4,currency:'EUR',plannedBudget:'230.5',
 fundingProgramme:'Synthetic existing programme',fundingCallRef:'CALL-01',fundingDeadline:'2027-05-01',fundingState:'RESEARCHING'};

function open(pane='overview',permission:(role:string)=>boolean=()=>true){
 const api={list:vi.fn(()=>of([project])),detail:vi.fn(()=>of(project)),qrFeedback:vi.fn(()=>of([])),
  supportPlan:vi.fn(()=>of(support)),updateSupport:vi.fn(()=>of({...support,version:5})),
  updateExecution:vi.fn(()=>of({...project,executionMode:'SOFTWARE',executionVersion:4})),
  updateStage:vi.fn(()=>of({projectId:project.id,stage:'DESIGN',stageVersion:3})),create:vi.fn(()=>of(project))};
 TestBed.configureTestingModule({imports:[NextProjectPageComponent],providers:[provideRouter([]),
   {provide:ActivatedRoute,useValue:{snapshot:{data:{projectPane:pane},queryParamMap:convertToParamMap({})}}},
   {provide:AuthService,useValue:{hasPermission:permission}},{provide:NextProjectService,useValue:api}]});
 const fixture=TestBed.createComponent(NextProjectPageComponent);
 fixture.componentInstance.select(project.id);
 fixture.detectChanges();
 return {fixture,vm:fixture.componentInstance,host:fixture.nativeElement as HTMLElement,api};
}

describe('NextProject project workspace',()=>{
 afterEach(()=>TestBed.resetTestingModule());
 it('keeps search and selection while showing the baseline only in detailed mode',async()=>{
  const {fixture,vm,host,api}=open();
  await fixture.whenStable();
  const frame=host.parentElement!;
  const search=host.querySelector<HTMLInputElement>('#project-query')!;
  search.value='kept search';search.dispatchEvent(new Event('input',{bubbles:true}));
  const extended=host.querySelector<HTMLElement>('article .project-extra')!;
  expect(getComputedStyle(extended).display).toBe('none');
  expect(host.querySelector('article')?.textContent).toContain(project.problem);
  expect(host.querySelector('article')?.textContent).toContain(project.expected_benefit);
  try {
   frame.classList.add('nd-workspace-detailed');fixture.detectChanges();
   expect(getComputedStyle(extended).display).toBe('block');
   expect(extended.textContent).toContain(project.baseline);
   expect(host.querySelector('#project-query')).toBe(search);
   expect(vm.query).toBe('kept search');expect(vm.selected()?.id).toBe(project.id);
   expect(api.detail).toHaveBeenCalledOnce();
  } finally {frame.classList.remove('nd-workspace-detailed');}
 });
 it('keeps NextVoice evidence distinct from QR feedback and lazy loads references',()=>{
  const {fixture,vm,host,api}=open('sources');
  expect(host.querySelector('article')?.textContent).toContain('evidence-a');
  expect(api.qrFeedback).not.toHaveBeenCalled();
  vm.loadQrLinks();fixture.detectChanges();
  expect(api.qrFeedback).toHaveBeenCalledWith(project.id,0);
  expect(host.querySelector('article')?.textContent).toContain('no QR-linked feedback');
 });
 it('uses separate execution and stage revisions and exposes no write controls without permissions',()=>{
  const {vm,api,fixture,host}=open('work');
  vm.startEdit();vm.workMode='SOFTWARE';vm.ownerLabel='Digital Services';vm.saveExecution();fixture.detectChanges();
  expect(api.updateExecution.mock.calls[0]).toEqual([project.id,expect.objectContaining({expectedVersion:3,executionMode:'SOFTWARE',ownerLabel:'Digital Services'})]);
  expect(vm.selected()?.stageVersion).toBe(2);
  vm.stageDraft='DESIGN';vm.saveStage();
  expect(api.updateStage.mock.calls[0]).toEqual([project.id,{expectedVersion:2,stage:'DESIGN'}]);
  expect(host.querySelector('article a')).not.toBeNull();
 });
 it('protects readonly views even when a write handler is called directly',()=>{
  const {vm,host,api}=open('work',role=>role==='nextproject.view');
  vm.startEdit();vm.stageDraft='DESIGN';vm.saveStage();vm.showCreate();
  expect(host.querySelector('.project-create')).toBeNull();
  expect(host.querySelector('.stage-form')).toBeNull();
  expect(api.updateStage).not.toHaveBeenCalled();
  expect(vm.createOpen()).toBe(false);
 });
 it('loads finance directly and edits budget without overwriting grant status',()=>{
  const {vm,api,host}=open('finance');
  expect(api.supportPlan).toHaveBeenCalledWith(project.id);
  expect(host.querySelector('article')?.textContent).toContain('230.5 EUR');
  vm.editSupport();vm.budgetText='990.50';vm.saveSupport();
  expect(api.updateSupport.mock.calls[0]).toEqual([project.id,expect.objectContaining({
   expectedVersion:4,plannedBudget:'990.50',currency:'EUR',fundingState:'RESEARCHING',fundingCallRef:'CALL-01'
  })]);
  expect(vm.supportEditing()).toBe(false);
 });
 it('keeps funding a reported record and leaves money fields alone',()=>{
  const {vm,api,host}=open('funding');
  expect(host.querySelector('article')?.textContent).toContain('Synthetic existing programme');
  vm.editSupport();vm.fundingState='SUBMITTED_EXTERNALLY';vm.saveSupport();
  expect(api.updateSupport.mock.calls[0]).toEqual([project.id,expect.objectContaining({
    plannedBudget:'230.5',currency:'EUR',fundingState:'SUBMITTED_EXTERNALLY',expectedVersion:4
  })]);
 });
 it('ignores late responses from the prior project',()=>{
  const {vm,api}=open();
  const late=new Subject<Project>();
  api.detail.mockReturnValueOnce(late).mockReturnValueOnce(of({...project,id:'current'}));
  vm.select('previous');vm.select('current');late.next({...project,id:'previous'});
  expect(vm.selected()?.id).toBe('current');
 });
});

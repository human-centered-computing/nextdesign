import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { afterEach, describe,expect,it,vi } from 'vitest';
import { AuthService } from '@platform/core/auth/auth.service';
import { NextVoteSurveyPage } from './nextvote-survey.page';
import { NextVoteSurveyService, Survey, SurveyDraft } from './nextvote-survey.service';
import { ApprovalDraftService } from '../nextapproval/approval-draft.service';
import { NEXTVOTE_REPORT } from './nextvote-report';

const renderReport=vi.fn(async()=>new File(['%PDF-1'], 'NextVote-report.pdf',{type:'application/pdf'}));
const base:Survey={id:'synthetic-poll',title:'Synthetic survey',question:'Can we improve this service?',
 options:[{id:'a',label:'Agree'},{id:'b',label:'Disagree'}],status:'OPEN',createdAt:'2026-12-22T06:00:00Z',closedAt:null,
 canVote:true,canClose:true,canHandoff:false,canPlanPublication:false,myOptionId:null};
const closed={...base,status:'CLOSED' as const,closedAt:'2026-12-22T06:30:00Z',canClose:false,canVote:false,canHandoff:true,canPlanPublication:true};
const group={kind:'GROUP' as const,id:'group-test',label:'Synthetic participants'};
const person={kind:'PERSON' as const,id:'person-test',label:'Synthetic participant'};
const summary={id:closed.id,title:closed.title,question:closed.question,options:[{id:'a',label:'Agree',count:1},{id:'b',label:'Disagree',count:1}],participantCount:2,responseCount:2,closedAt:closed.closedAt!};
function open(results=false){
 const api={
  list:vi.fn(()=>of({items:[base]})),get:vi.fn(()=>of(base)),
  search:vi.fn(()=>of({items:[group,person]})),create:vi.fn((_draft:SurveyDraft,_key:string)=>of(base)),
  vote:vi.fn(()=>of({...base,myOptionId:'a',canVote:false})),close:vi.fn(()=>of(closed)),
  handoff:vi.fn(()=>of(summary)),publication:vi.fn(()=>of({...closed,publicationAt:'2099-01-01T07:00:00.000Z'})),
 };
 const approval={openForApprovalPdf:vi.fn(()=>true)};
 TestBed.configureTestingModule({imports:[NextVoteSurveyPage],providers:[
  provideRouter([]),{provide:ActivatedRoute,useValue:{snapshot:{data:{surveyResults:results}}}},
  {provide:AuthService,useValue:{hasPermission:()=>true}},
  {provide:NextVoteSurveyService,useValue:api},{provide:ApprovalDraftService,useValue:approval},{provide:NEXTVOTE_REPORT,useValue:renderReport},
 ]});
 const fixture=TestBed.createComponent(NextVoteSurveyPage);fixture.detectChanges();
 return {api,approval,fixture,page:fixture.componentInstance,host:fixture.nativeElement as HTMLElement};
}
afterEach(()=>TestBed.resetTestingModule());

describe('NextVote survey workspace',()=>{
 it('creates dynamic choices for one group and one person without sending labels or duplicates',()=>{
  const {api,page}=open();page.start();page.title='My test';page.question='A synthetic question';
  page.defaultOptions();page.add();page.options[2].label='Undecided';
  page.searchTerm='synthetic';page.search();
  page.addAudience(group);page.addAudience(person);page.addAudience(person);page.create();
  expect(api.create.mock.calls[0]).toEqual([{
   title:'My test',question:'A synthetic question',options:[expect.any(String),expect.any(String),'Undecided'],
   audience:[{kind:'GROUP',id:group.id},{kind:'PERSON',id:person.id}],
  },expect.any(String)]);
  expect(page.feedback()).toBe('created');
 });
 it('retains the draft and request key when a retry is needed',()=>{
  const {api,page}=open();page.start();page.title='My test';page.question='A synthetic question';page.addAudience(person);
  api.create.mockReturnValueOnce(throwError(()=>new Error('unavailable')));
  page.create();expect(page.title).toBe('My test');page.create();
  expect(api.create.mock.calls[0][1]).toBe(api.create.mock.calls[1][1]);
 });
 it('records one selected response and requires explicit closure confirmation',()=>{
  const {api,page}=open();page.select(base.id);page.vote();expect(api.vote).not.toHaveBeenCalled();
  page.optionId='a';page.vote();page.vote();expect(api.vote).toHaveBeenCalledOnce();
  page.close();expect(api.close).not.toHaveBeenCalled();
  page.closeConfirm.set(true);page.close();expect(api.close).toHaveBeenCalledWith(base.id);
  expect(page.selected()?.status).toBe('CLOSED');
 });
 it('loads the closed private summary, shows the chart and opens a draft only on request',async()=>{
  const {api,page,fixture,host,approval}=open();
  api.get.mockReturnValue(of(closed));page.select(base.id);page.showHandoff();fixture.detectChanges();
  expect(host.querySelectorAll('progress')).toHaveLength(2);
  expect(approval.openForApprovalPdf).not.toHaveBeenCalled();
  await page.openApproval();
  expect(renderReport).toHaveBeenCalledWith(expect.anything(),summary,expect.any(Boolean));
  expect(approval.openForApprovalPdf).toHaveBeenCalledOnce();
 });
 it('saves a publication time without closing, voting or opening approval',()=>{
  const {api,page,approval}=open();api.get.mockReturnValue(of(closed));page.select(base.id);
  page.publishDate='2099-01-01T10:00';page.savePublication();
  expect(api.publication).toHaveBeenCalledWith(base.id,new Date('2099-01-01T10:00').toISOString());
  expect(api.close).not.toHaveBeenCalled();expect(approval.openForApprovalPdf).not.toHaveBeenCalled();
 });
 it('shows no unapproved results in the publication view',()=>{
  const {api,host}=open(true);
  expect(api.list).not.toHaveBeenCalled();
  expect(api.handoff).not.toHaveBeenCalled();
  expect(host.querySelector('progress')).toBeNull();
  expect(host.querySelector('.survey-empty')).not.toBeNull();
 });
});

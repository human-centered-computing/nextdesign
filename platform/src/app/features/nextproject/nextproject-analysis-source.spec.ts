import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { of, Subject } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { NextProjectPageComponent } from './nextproject-page.component';
import { AnalysisSource, NextProjectService } from './nextproject.service';

const ref={feedback_id:'4ac3c7d3-61fc-4bba-86da-523a1e8c703d',reason:'old reference must not be shown'};
function setup(){
  const pending=new Subject<AnalysisSource>();
  const api={
    list:vi.fn(()=>of([])),
    detail:vi.fn((id:string)=>of({id,title:'Synthetic '+id,status:'DRAFT',feedbackLinks:id==='one'?[ref]:[]})),
    analysisSource:vi.fn(()=>pending)
  };
  TestBed.configureTestingModule({imports:[NextProjectPageComponent],providers:[
    provideRouter([]),{provide:AuthService,useValue:{hasPermission:()=>false}},
    {provide:NextProjectService,useValue:api}
  ]});
  const fixture=TestBed.createComponent(NextProjectPageComponent);
  fixture.componentInstance.select('one');
  fixture.detectChanges();
  return {fixture,page:fixture.componentInstance,pending,api};
}

describe('NextProject linked analysis source',()=>{
  afterEach(()=>{TestBed.resetTestingModule();localStorage.clear();document.documentElement.dir='ltr';});
  it('reveals a current source and its return link only after the server checks it',()=>{
    const {fixture,page,pending,api}=setup();
    expect(fixture.nativeElement.textContent).not.toContain(ref.reason);
    expect(fixture.nativeElement.querySelector('a[href*="nextvoicecenter"]')).toBeNull();
    page.checkSource('one',ref.feedback_id);
    expect(api.analysisSource).toHaveBeenCalledWith('one',ref.feedback_id);
    pending.next({state:'CHANGED',feedbackId:ref.feedback_id,linkedVersion:2,currentVersion:3,reason:'verified synthetic rationale'});
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('verified synthetic rationale');
    expect(fixture.nativeElement.querySelector('a[href*="nextvoicecenter"]').getAttribute('href')).toContain('feedback='+ref.feedback_id);
  });
  it('discards source metadata in a restricted response',()=>{
    const {fixture,page,pending}=setup();
    page.checkSource('one',ref.feedback_id);
    pending.next({state:'RESTRICTED',feedbackId:ref.feedback_id,reason:'must stay hidden'});
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('must stay hidden');
    expect(fixture.nativeElement.querySelector('a[href*="nextvoicecenter"]')).toBeNull();
  });
  it('does not attach a late source response to a different project',()=>{
    const {fixture,page,pending}=setup();
    page.checkSource('one',ref.feedback_id);
    page.select('two');
    pending.next({state:'VERIFIED',feedbackId:ref.feedback_id,linkedVersion:2,currentVersion:2,reason:'not for project two'});
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('not for project two');
    expect(page.sourceCard()).toBeNull();
  });
});

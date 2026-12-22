import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { APP_CONFIG } from '../../core/config/app-config';
import { AuthService } from '../../core/auth/auth.service';
import { IndependentReviewService } from '../nextvoice/independent-review.service';
import { IndependentReviewQueueComponent } from './independent-review-queue.component';

const row={id:'review-1',feedbackId:'case-1',version:3,resolutionVersion:2,
  reason:'A synthetic independent review request.',requestedAt:'2026-12-22T02:26:00Z'};
const roles=['nextvoice.center.view','nextvoice.center.independent-review'];

describe('independent review center queue',()=>{
  afterEach(()=>TestBed.resetTestingModule());
  function setup(permissions:string[],response=of({items:[row],page:0,size:20,hasNext:false}),enabled=true){
    const api={queue:vi.fn(()=>response)};
    TestBed.configureTestingModule({imports:[IndependentReviewQueueComponent],providers:[
      {provide:IndependentReviewService,useValue:api},
      {provide:APP_CONFIG,useValue:{features:{nextVoiceIndependentReviewPilot:enabled}}},
      {provide:AuthService,useValue:{hasPermission:(permission:string)=>permissions.includes(permission)}},
    ]});
    const fixture=TestBed.createComponent(IndependentReviewQueueComponent);
    fixture.detectChanges();
    return {api,root:fixture.nativeElement as HTMLElement};
  }
  it('never queries unless both center permissions are present',()=>{
    const {api,root}=setup([roles[0]]);
    expect(api.queue).not.toHaveBeenCalled();
    expect(root.querySelector('[role=alert]')).not.toBeNull();
    expect(root.querySelector('article')).toBeNull();
  });
  it('does not query when the pilot is disabled even with both roles',()=>{
    const {api,root}=setup(roles,undefined,false);
    expect(api.queue).not.toHaveBeenCalled();
    expect(root.querySelector('article')).toBeNull();
  });
  it('lists pending review data without a decision control',()=>{
    const {api,root}=setup(roles);
    expect(api.queue).toHaveBeenCalledWith(0);
    expect(root.querySelector('article')?.textContent).toContain(row.reason);
    expect(root.querySelector('article button')).toBeNull();
  });
  it('does not treat a server-side permission denial as an empty queue',()=>{
    const {root}=setup(roles,throwError(()=>new HttpErrorResponse({status:403})));
    expect(root.querySelector('[role=alert]')).not.toBeNull();
    expect(root.querySelector('article')).toBeNull();
  });
});

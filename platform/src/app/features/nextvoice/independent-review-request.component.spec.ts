import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { IndependentReviewRequestComponent } from './independent-review-request.component';
import { IndependentReviewService } from './independent-review.service';
import type { FeedbackDetail } from './nextvoice.service';

const when='2026-12-22T02:26:00Z';
const resolvedCase:FeedbackDetail={
  id:'case-1',trackingNumber:'NV-CASE1',kind:'PROBLEM',title:'A synthetic problem',
  description:'Synthetic issue with no personal data.',status:'RESOLVED',language:'en',
  createdAt:when,caseVersion:3,events:[{operation:'RESOLVED',origin:'CENTER',message:'Resolved',
    unitKind:null,unitName:null,createdAt:when,caseVersion:2}],
};
const review={id:'review-1',feedbackId:resolvedCase.id,version:3,resolutionVersion:2,
  reason:'Independent examination of this resolution.',requestedAt:when};

describe('independent review request',()=>{
  afterEach(()=>TestBed.resetTestingModule());
  function setup(){
    const api={history:vi.fn(() => of([] as typeof review[])),request:vi.fn(()=>of(review))};
    TestBed.configureTestingModule({imports:[IndependentReviewRequestComponent],providers:[{provide:IndependentReviewService,useValue:api}]});
    const fixture=TestBed.createComponent(IndependentReviewRequestComponent);
    fixture.componentRef.setInput('record',resolvedCase);
    fixture.detectChanges();
    return {api,fixture,root:fixture.nativeElement as HTMLElement};
  }
  async function fill(fixture:ComponentFixture<IndependentReviewRequestComponent>,root:HTMLElement, text:string){
    const input=root.querySelector('textarea')!;
    input.value=text;
    input.dispatchEvent(new Event('input',{bubbles:true}));
    await fixture.whenStable();fixture.detectChanges();
  }
  it('opens the separate request form, keeps draft and reuses a key after failed submission',async()=>{
    const {api,fixture,root}=setup();
    expect(api.history).not.toHaveBeenCalled();
    root.querySelector('button')!.click();fixture.detectChanges();await fixture.whenStable();
    expect(api.history).toHaveBeenCalledWith(resolvedCase.id);
    await fill(fixture,root,'short');
    expect(root.querySelector<HTMLButtonElement>('button[type=submit]')!.disabled).toBe(true);
    await fill(fixture,root,review.reason);
    api.request.mockReturnValueOnce(throwError(()=>new Error('synthetic failure')));
    root.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    fixture.detectChanges();
    expect(root.querySelector('[role=alert]')).not.toBeNull();
    expect(root.querySelector('textarea')!.value).toBe(review.reason);
    root.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    fixture.detectChanges();
    expect(api.request).toHaveBeenCalledTimes(2);
    expect(api.request.mock.calls[0]).toEqual([resolvedCase.id,3,review.reason,expect.any(String)]);
    expect(api.request.mock.calls[0]).toEqual(api.request.mock.calls[1]);
    expect(root.querySelector('[role=status]')).not.toBeNull();
    expect(root.querySelector('textarea')).toBeNull();
  });
  it('shows a prior pending request and cannot create another for that resolution',()=>{
    const {api,fixture,root}=setup();
    api.history.mockReturnValueOnce(of([review]));
    root.querySelector('button')!.click();fixture.detectChanges();
    expect(root.querySelector('[role=status]')).not.toBeNull();
    expect(root.querySelector('textarea')).toBeNull();
    fixture.componentInstance.submit();
    expect(api.request).not.toHaveBeenCalled();
  });
});

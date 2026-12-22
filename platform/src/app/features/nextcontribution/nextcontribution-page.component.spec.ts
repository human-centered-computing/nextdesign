import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService, mapNextLifeToken } from '../../core/auth/auth.service';
import { NextContributionPageComponent, Contribution } from './nextcontribution-page.component';
describe('NextContribution shared shell contract',()=>{
 let api:HttpTestingController;let page:NextContributionPageComponent;
 beforeEach(async()=>{
  localStorage.removeItem('nextlife.language');
  TestBed.configureTestingModule({providers:[provideHttpClient(withXhr()),provideHttpClientTesting(),{provide:AuthService,useValue:{user:()=>({id:'verified-subject',realmRoles:['nextcontribution.view','nextcontribution.create','nextcontribution.update']})}}]});
  api=TestBed.inject(HttpTestingController);page=TestBed.runInInjectionContext(()=>new NextContributionPageComponent());api.expectOne('/api/nextcontribution/contributions').flush([]);await Promise.resolve();
 });
 afterEach(()=>{api.verify();localStorage.removeItem('nextlife.language');});
 it('binds submissions to the verified shell identity and keeps event IDs stable on retry',async()=>{
  page.open();page.draft['title']='Synthetic';page.draft['projectId']='synthetic';page.draft['groupedCommitRefs']='commit-a\ncommit-b';page.segments[0].role='AUTHOR';page.segments[0].workSegment='Synthetic';const event=page.eventId;
  const saving=page.save();const req=api.expectOne('/api/nextcontribution/contributions');expect(req.request.body.uploaderActorId).toBe('verified-subject');expect(req.request.body.contribution.groupedCommitRefs).toEqual(['commit-a','commit-b']);expect(req.request.body.eventId).toBe(event);req.flush({}, {status:503,statusText:'Unavailable'});await saving;expect(page.editor).toBe(true);expect(page.eventId).toBe(event);expect(page.error()).toContain('503');
 });
 it('does not grant independent review or AI authorship by implication',()=>{
  expect(page.can('review')).toBe(false);page.open();const segment=page.segments[0];segment.humanAuthorshipDeclared=true;segment.actorType='AI_WORKLOAD';page.segmentType(segment);expect(segment.humanAuthorshipDeclared).toBe(false);
  const user=mapNextLifeToken({sub:'alias',realm_access:{roles:['NEXTID_ADMIN']},groups:['/apps/nextcontribution/viewers']});const context={userState:()=>user} as unknown as AuthService;expect(AuthService.prototype.hasPermission.call(context,'nextcontribution.view')).toBe(false);
 });
 it('preserves unverified attribution despite a committed ledger snapshot',async()=>{
  const record={contributionId:'synthetic',verificationStatus:'DECLARED_UNVERIFIED'} as Contribution;const choosing=page.choose(record);
  api.expectOne('/api/nextcontribution/contributions/synthetic').flush(record);api.expectOne('/api/nextcontribution/contributions/synthetic/ledger').flush({anchors:[{status:'COMMITTED',proofVerified:false}],integrity:{integrityAnchored:true,proofVerified:false}});await choosing;
  expect(page.selected()?.verificationStatus).toBe('DECLARED_UNVERIFIED');expect(page.ledger()?.integrity.proofVerified).toBe(false);
 });
});


describe('NextContribution workspace density', () => {
 it('retains a single draft, required inputs and permissions across Sade and Ayrıntılı', async () => {
  TestBed.configureTestingModule({ imports:[NextContributionPageComponent],providers:[
   provideHttpClient(withXhr()),provideHttpClientTesting(),
   {provide:AuthService,useValue:{user:()=>({id:'fixture',realmRoles:['nextcontribution.view','nextcontribution.create']})}}
  ]});
  const fixture=TestBed.createComponent(NextContributionPageComponent);
  const api=TestBed.inject(HttpTestingController);
  api.expectOne('/api/nextcontribution/contributions').flush([]);
  await Promise.resolve();
  await vi.waitFor(()=>expect(fixture.componentInstance.busy()).toBe(false));
  fixture.detectChanges();
  const host=fixture.nativeElement as HTMLElement;
  host.querySelector<HTMLButtonElement>('.hero button.primary')!.click();
  await fixture.whenStable();
  fixture.detectChanges();
  const panel=host.querySelector<HTMLElement>('#nct-editor-details')!;
  const title=host.querySelectorAll<HTMLInputElement>('form.editor input[required]')[1];
  const evidenceField=Array.from(panel.querySelectorAll('label')).find(x=>x.textContent?.includes('Evidence references'))!;
  const evidence=evidenceField.querySelector('textarea')!;
  const event=fixture.componentInstance.eventId;
  expect(getComputedStyle(panel).display).toBe('none');
  expect(title.required).toBe(true);
  expect(host.querySelector('.disclosure')).not.toBeNull();
  host.querySelector<HTMLButtonElement>('[aria-controls="nct-editor-details"]')!.click();
  fixture.detectChanges();
  expect(fixture.componentInstance.editorExtras()).toBe(true);
  expect(getComputedStyle(panel).display).not.toBe('none');
  evidence.value='synthetic evidence';
  evidence.dispatchEvent(new Event('input'));
  await fixture.whenStable();
  host.classList.add('nd-workspace-detailed');
  fixture.detectChanges();
  host.classList.remove('nd-workspace-detailed');
  fixture.detectChanges();
  expect(evidenceField.querySelector('textarea')).toBe(evidence);
  expect(fixture.componentInstance.draft['evidenceRefs']).toBe('synthetic evidence');
  expect(fixture.componentInstance.eventId).toBe(event);
  expect(fixture.componentInstance.can('review')).toBe(false);
  expect(host.querySelector('button[type="submit"]')).not.toBeNull();
  api.verify();
 });
});

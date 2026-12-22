import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach,describe,it,expect,vi } from 'vitest';
import { of } from 'rxjs';
import { NextProjectPageComponent } from './nextproject-page.component';
import { NextProjectService, type Project } from './nextproject.service';

describe('NextProject workspace modes',()=>{
 afterEach(()=>TestBed.resetTestingModule());
 it('reveals project measurements and evidence revisions without resetting selection or search',async()=>{
  const project:Project={id:'project-a',title:'A synthetic project',problem:'An access problem',status:'DRAFT',
    baseline:'Baseline measurement',expected_benefit:'Expected outcome',
    nextVoiceEvidence:[{id:'evidence-a',sourceVersion:2,createdAt:'2026-12-22T00:00:00Z'}]};
  const api={list:vi.fn(()=>of([project])),detail:vi.fn(()=>of(project))};
  TestBed.configureTestingModule({imports:[NextProjectPageComponent],providers:[provideRouter([]),{provide:NextProjectService,useValue:api}]});
  const fixture=TestBed.createComponent(NextProjectPageComponent);
  fixture.componentInstance.select(project.id);
  fixture.detectChanges();
  await fixture.whenStable();
  const host=fixture.nativeElement as HTMLElement;
  const frame=host.parentElement!;
  const search=host.querySelector<HTMLInputElement>('#project-query')!;
  search.value='kept search';
  search.dispatchEvent(new Event('input',{bubbles:true}));
  const extended=host.querySelector<HTMLElement>('article .project-extra')!;
  const revision=host.querySelector<HTMLElement>('.project-extra-inline')!;
  expect(getComputedStyle(extended).display).toBe('none');
  expect(getComputedStyle(revision).display).toBe('none');
  expect(host.querySelector('article')?.textContent).toContain(project.problem);
  expect(host.querySelector('article a')).not.toBeNull();
  try {
   frame.classList.add('nd-workspace-detailed');
   fixture.detectChanges();
   expect(getComputedStyle(extended).display).toBe('block');
   expect(extended.textContent).toContain(project.baseline);
   expect(extended.textContent).toContain(project.expected_benefit);
   expect(getComputedStyle(revision).display).toBe('inline');
   expect(host.querySelector('#project-query')).toBe(search);
   expect(fixture.componentInstance.query).toBe('kept search');
   expect(fixture.componentInstance.selected()?.id).toBe(project.id);
   expect(api.detail).toHaveBeenCalledOnce();
   expect(api.list).toHaveBeenCalledOnce();
  } finally {frame.classList.remove('nd-workspace-detailed');}
 });
});

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { WorkspaceDetailToggle } from '../components/workspace-detail-toggle.component';
import { WorkspaceDetailService } from '../services/workspace-detail.service';

@Component({
  standalone: true, imports: [WorkspaceDetailToggle],
  template: `
    <nd-workspace-detail-toggle lang="tr" controls="detail" />
    <section id="detail" [hidden]="!view.detailed()">Evidence and next step</section>
    <input aria-label="Open draft" value="Existing draft" />
  `,
})
class WorkspaceExample {
  constructor(readonly view: WorkspaceDetailService) {}
}

afterEach(() => {
  TestBed.resetTestingModule();
  sessionStorage.removeItem('nextlife.workspace.detail-mode');
});

describe('Shared workspace details', () => {
  it('only changes detail visibility and keeps the same in-progress form', () => {
    sessionStorage.removeItem('nextlife.workspace.detail-mode');
    const fixture = TestBed.createComponent(WorkspaceExample);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const draft = root.querySelector('input')!;
    draft.value = 'Unsubmitted edit';
    const details = root.querySelector<HTMLElement>('#detail')!;
    expect(details.hidden).toBe(true);
    root.querySelector<HTMLButtonElement>('[data-detail-mode="detailed"]')!.click();
    fixture.detectChanges();
    expect(details.hidden).toBe(false);
    expect(root.querySelector('input')).toBe(draft);
    expect(draft.value).toBe('Unsubmitted edit');
    expect(sessionStorage.getItem('nextlife.workspace.detail-mode')).toBe('detailed');
    root.querySelector<HTMLButtonElement>('[data-detail-mode="simple"]')!.click();
    fixture.detectChanges();
    expect(details.hidden).toBe(true);
    expect(draft.value).toBe('Unsubmitted edit');
  });

  it('shares the user’s choice across workspace component instances', () => {
    sessionStorage.setItem('nextlife.workspace.detail-mode', 'detailed');
    const fixture = TestBed.createComponent(WorkspaceExample);
    const next = TestBed.createComponent(WorkspaceExample);
    fixture.detectChanges();
    next.detectChanges();
    expect(next.nativeElement.querySelector('#detail').hidden).toBe(false);
    fixture.nativeElement.querySelector('[data-detail-mode="simple"]').click();
    next.detectChanges();
    expect(next.nativeElement.querySelector('#detail').hidden).toBe(true);
  });
});

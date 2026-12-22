import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { Observable, Subject, throwError, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { NextVoiceService, type RoutingUnit } from '../nextvoice/nextvoice.service';
import { FeedbackQrLibrary } from './feedback-qr-library.service';
import { NextVoiceCenterFeedbackQrComponent } from './nextvoicecenter-feedback-qr.component';

async function open(source: Observable<{ units: RoutingUnit[] }>) {
  const units = vi.fn(() => source);
  TestBed.configureTestingModule({
    imports: [NextVoiceCenterFeedbackQrComponent],
    providers: [
      provideRouter([]),
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: I18nService, useValue: { language: signal('tr'), translate: (key: string) => key } },
      { provide: NextVoiceService, useValue: { units } },
      { provide: FeedbackQrLibrary, useValue: {} },
      { provide: AuthService, useValue: { hasPermission: () => true } },
    ],
  });
  const fixture = TestBed.createComponent(NextVoiceCenterFeedbackQrComponent);
  fixture.detectChanges();
  await fixture.whenStable();
  return { fixture, page: fixture.nativeElement as HTMLElement, units };
}

describe('QR designer unit chooser', () => {
  it('loads automatically on opening and displays only real selectable units', async () => {
    const source = new Subject<{ units: RoutingUnit[] }>();
    const { fixture, page, units } = await open(source);
    expect(units).toHaveBeenCalledTimes(1);
    expect(page.querySelector('nd-status-panel[data-kind="loading"] [role="status"]')).not.toBeNull();
    const example: RoutingUnit = { id: 'pt', name: 'Fizik Tedavi', active: true, selectable: true, kind: 'UNIT', category: 'ACADEMIC', parentId: null };
    source.next({ units: [example, { ...example, id: 'old', active: false }] });
    source.complete();
    fixture.detectChanges();
    await fixture.whenStable();
    const search = page.querySelector<HTMLInputElement>('#qr-unit-search')!;
    expect(search.disabled).toBe(false);
    expect([...page.querySelector<HTMLSelectElement>('#qr-target')!.options].map(o => o.value)).toEqual(['', '@central', 'pt']);
  });

  it('shows the non-blocking NextOrg warning without a manual reload button', async () => {
    const { page, units } = await open(throwError(() => new Error('unavailable')));
    expect(units).toHaveBeenCalledTimes(1);
    expect(page.querySelector('nd-status-panel[data-kind="warning"] [role="status"]')?.textContent).toContain('NextOrg');
    expect(page.querySelector<HTMLInputElement>('#qr-unit-search')!.disabled).toBe(true);
    expect(page.querySelector<HTMLSelectElement>('#qr-target')!.disabled).toBe(false);
    expect([...page.querySelector('form')!.querySelectorAll('button')].map(b => b.textContent)).not.toContain('Birimleri yenile');
  });
});

it('offers searchable optional project association and preserves the selected target across searches',async()=>{
  const {fixture,page}=await open(of({units:[]}));
  const component=fixture.componentInstance;
  const library=TestBed.inject(FeedbackQrLibrary);
  const row={id:'e48e5c28-e068-4a70-8ec2-afc87f43190b',title:'Synthetic project'};
  library.projects=vi.fn().mockResolvedValueOnce([row]).mockResolvedValueOnce([]);
  expect(page.querySelector<HTMLSelectElement>('#qr-project')!.value).toBe('');
  component.projectQuery='Synth';await component.searchProjects();fixture.detectChanges();
  expect(page.querySelector<HTMLSelectElement>('#qr-project')!.options[1].text).toContain(row.title);
  component.chooseProject(row.id);
  component.projectQuery='Nothing';await component.searchProjects();fixture.detectChanges();
  expect(component.projectId).toBe(row.id);
  expect(component.projectOptions()).toEqual([row]);
  component.chooseProject('');expect(component.projectId).toBe('');
});

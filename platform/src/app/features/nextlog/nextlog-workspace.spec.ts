import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { AuthService } from '../../core/auth/auth.service';
import { ToastService } from '../../core/notifications/toast.service';
import { NextLogPageComponent } from './nextlog-page.component';
import { NextLogService } from './nextlog.service';
import { ApplicationLog, DeveloperIncident } from './nextlog.models';

const incident: DeveloperIncident = {
  id: 24, incidentTime: '2026-12-22T02:31:00Z', title: 'Sentetik hata', module: 'nextvoice',
  severity: 'CRITICAL', status: 'OPEN', message: 'Sentetik hata ayrıntısı', httpStatus: 503,
  endpoint: '/fixture', stackTrace: 'fixture-stack',
};
const diagnostic: ApplicationLog = {
  id: 25, logTime: '2026-12-22T02:32:00Z', module: 'nextvoice', level: 'WARN',
  logger: 'nextvoice.nextorg.routing-directory', message: 'NextOrg connection settings are incomplete.',
  metadataJson: '{"code":"DIRECTORY_NOT_CONFIGURED","dependency":"nextorg","status":503}',
};

async function setup() {
  TestBed.configureTestingModule({
    imports: [NextLogPageComponent],
    providers: [
      { provide: AuthService, useValue: { user: () => null } },
      { provide: ToastService, useValue: {} },
      { provide: NextLogService, useValue: {
        summary: () => of({ todayEventCount: 1, openIncidentCount: 1, criticalIncidentCount: 1 }),
        onlineUsers: () => of({ available: false }), moduleSummary: () => of([]), recentEvents: () => of([incident]),
        auditEvents: () => of({ content: [] }), incidents: () => of({ content: [incident] }),
        applicationLogs: () => of({ content: [diagnostic] }), securitySummary: () => of(null), mfaEvents: () => of([]),
        incidentActions: vi.fn(() => of([])), liveIncidents: () => new AbortController(),
      } },
    ]
  });
  const fixture = TestBed.createComponent(NextLogPageComponent);
  fixture.detectChanges();
  await fixture.whenStable();
  return { fixture, host: fixture.nativeElement as HTMLElement };
}

describe('NextLog workspace modes', () => {
  it('uses Sade for critical state and adds dashboard guidance and metrics in Ayrıntılı', async () => {
    const { fixture, host } = await setup();
    const guide = host.querySelector<HTMLElement>('nd-info-note-panel')!.parentElement!;
    const critical = host.querySelector<HTMLElement>('.metrics .danger')!;
    expect(getComputedStyle(critical).display).not.toBe('none');
    expect(getComputedStyle(guide).display).toBe('none');
    expect(host.querySelector('.metrics .online strong')?.textContent).toBe('—');
    host.classList.add('nd-workspace-detailed');
    fixture.detectChanges();
    expect(getComputedStyle(guide).display).not.toBe('none');
    expect(getComputedStyle(critical).display).not.toBe('none');
  });

  it('keeps the same diagnostic, input value and expanded export while switching density', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.selectTab('logs');
    fixture.detectChanges();
    await fixture.whenStable();
    const details = host.querySelector<HTMLDetailsElement>('.diagnostic-details')!;
    const filter = host.querySelector<HTMLInputElement>('input[aria-label="Request ID"]')!;
    const scope = () => getComputedStyle(host.querySelector<HTMLElement>('.table-wrap th.workspace-extra')!).display;
    expect(scope()).toBe('none');
    details.open = true;
    host.classList.add('nd-workspace-detailed');
    fixture.detectChanges();
    expect(scope()).not.toBe('none');
    filter.value = 'fixture-filter';
    filter.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    host.classList.remove('nd-workspace-detailed');
    fixture.detectChanges();
    expect(scope()).toBe('none');
    expect(getComputedStyle(filter).display).not.toBe('none');
    expect(filter.value).toBe('fixture-filter');
    expect(host.querySelector('.diagnostic-details')).toBe(details);
    expect(details.open).toBe(true);
    expect(details.querySelector('textarea')?.value).toContain('DIRECTORY_NOT_CONFIGURED');
    expect(details.querySelector('button')?.textContent).toBe('Özeti kopyala');
  });

  it('retains the same selected incident and action controls in both modes', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.selectTab('incidents');
    fixture.detectChanges();
    host.querySelector<HTMLButtonElement>('.incident-link')!.click();
    fixture.detectChanges();
    const drawer = host.querySelector<HTMLElement>('.drawer')!;
    const endpoint = drawer.querySelector<HTMLElement>('dl.workspace-extra')!;
    const action = drawer.querySelector<HTMLButtonElement>('button.success-btn')!;
    expect(getComputedStyle(endpoint).display).toBe('none');
    expect(action.textContent).toBe('Çözüldü');
    host.classList.add('nd-workspace-detailed');
    fixture.detectChanges();
    expect(host.querySelector('.drawer')).toBe(drawer);
    expect(getComputedStyle(endpoint).display).toBe('grid');
    expect(drawer.querySelector('button.success-btn')).toBe(action);
    expect(fixture.componentInstance.selectedIncident()?.id).toBe(24);
  });
});

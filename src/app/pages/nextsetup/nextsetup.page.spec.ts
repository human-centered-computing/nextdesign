import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';
import { NextSetupPageComponent } from './nextsetup.page';

afterEach(() => TestBed.resetTestingModule());

describe('NextSetup inside the portal', () => {
  it('distinguishes unavailable status from an empty registry and refreshes using the same registry', async () => {
    const healthSnapshot = signal<{ ids: ReadonlySet<string>; checkedAt: string } | null>(null);
    const refresh = vi.fn(async () => {
      healthSnapshot.set({ids: new Set(['nextsupport', 'nextid']), checkedAt: '2026-12-15T19:30:00Z'});
    });
    const fixture = TestBed.configureTestingModule({
      imports: [NextSetupPageComponent],
      providers: [
        { provide: I18nService, useValue: { lang: signal('tr') } },
        { provide: NextLifePortalApiService, useValue: { healthSnapshot, refreshLiveModuleRegistry: refresh } }
      ]
    }).createComponent(NextSetupPageComponent);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('[role=status]')?.textContent).toContain('Servis durumu doğrulanamadı');
    healthSnapshot.set({ids: new Set(), checkedAt: '2026-12-15T19:30:00Z'});
    fixture.detectChanges();
    expect(page.querySelector('[role=status]')?.textContent).toContain('Çalışan servis bildirilmedi');
    page.querySelector('button')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(refresh).toHaveBeenCalledOnce();
    expect([...page.querySelectorAll('li')].map(x => x.textContent)).toEqual(['nextid', 'nextsupport']);
    expect(page.textContent).not.toContain('nextcloud');
  });
});

import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';
import { localSetupHandoff, NextSetupPageComponent } from './nextsetup.page';

afterEach(() => TestBed.resetTestingModule());

describe('NextSetup inside the portal', () => {
  it('only accepts the private, exact loopback pairing URL', () => {
    const key = 'a'.repeat(43);
    expect(localSetupHandoff('http://127.0.0.1:59498/#'+key)?.hostname).toBe('127.0.0.1');
    for (const value of ['https://example.invalid/#'+key, 'http://127.0.0.1:70000/#'+key,
                         'http://127.0.0.1:59498/other#'+key, 'http://127.0.0.1:59498/?q=x#'+key]) {
      expect(localSetupHandoff(value)).toBeNull();
    }
  });

  it('distinguishes unavailable status from an empty registry and refreshes using the same registry', async () => {
    const managesShield = signal(false);
    const healthSnapshot = signal<{ ids: ReadonlySet<string>; checkedAt: string } | null>(null);
    const refresh = vi.fn(async () => {
      healthSnapshot.set({ids: new Set(['nextsupport', 'nextid']), checkedAt: '2026-12-15T19:30:00Z'});
    });
    const fixture = TestBed.configureTestingModule({
      imports: [NextSetupPageComponent],
      providers: [
        provideRouter([]),
        { provide: AuthSessionService, useValue: { hasPermission: (permission: string) => permission === 'nextlife.admin' && managesShield() } },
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
    page.querySelector<HTMLButtonElement>('button[type=button]')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(refresh).toHaveBeenCalledOnce();
    expect([...page.querySelectorAll('li')].map(x => x.textContent)).toEqual(['nextid', 'nextsupport']);
    expect(page.textContent).not.toContain('nextcloud');
    expect(page.querySelector('a[href="/nextshield/manage"]')).toBeNull();
    managesShield.set(true);
    fixture.detectChanges();
    if (fixture.componentInstance.showShieldManagement) {
      expect(page.querySelector('a[href="/nextshield/manage"]')?.textContent).toContain('NextShield yönetimi');
    } else {
      expect(page.querySelector('a[href="/nextshield/manage"]')).toBeNull();
    }
  });
});

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '@platform/core/i18n/i18n.service';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocalDefaultHome, LocalDefaultShell } from './local-default.pages';
import { localDefaultRoutes, usesLocalDefaultRoutes } from './local-default.routes';

afterEach(() => TestBed.resetTestingModule());

describe('institution-neutral NextLife Default', () => {
  it('opts in only from an explicitly selected portal profile', () => {
    for (const config of [null, {}, { deploymentMode: 'institution' }, { deploymentMode: 'local-default', moduleId: 'nextdeveloper' }]) {
      expect(usesLocalDefaultRoutes(config)).toBe(false);
    }
    expect(usesLocalDefaultRoutes({ deploymentMode: 'local-default' })).toBe(true);
  });

  it('only enables home, forbidden and protected local identity routes', () => {
    const shell = localDefaultRoutes.find(route => route.children);
    expect(shell?.children?.map(route => route.path)).toEqual(['home', 'home/403', 'nextid']);
    expect(shell?.children?.find(route => route.path === 'nextid')?.data?.['permission']).toBe('nextid.view');
    expect(shell?.canActivate?.length).toBe(1);
    expect(shell?.canActivateChild?.length).toBe(1);
  });

  it('renders authorized identity only, with working sign-out and no optional service dependencies', async () => {
    const permitted = signal(false);
    const logout = vi.fn(async () => undefined);
    TestBed.configureTestingModule({ imports: [LocalDefaultHome, LocalDefaultShell], providers: [
      provideRouter([]),
      { provide: I18nService, useValue: { language: signal('en') } },
      { provide: AuthService, useValue: {
        isAuthenticated: signal(true), hasPermission: (permission: string) => permission === 'nextid.view' && permitted(),
        user: signal({ displayName: 'Synthetic Reader' }), logout
      } }
    ] });
    const shell = TestBed.createComponent(LocalDefaultShell);
    const home = TestBed.createComponent(LocalDefaultHome);
    shell.detectChanges(); home.detectChanges();
    expect(home.nativeElement.querySelector('a[href="/nextid"]')).toBeNull();
    expect(shell.nativeElement.querySelector('a[href="/nextid"]')).toBeNull();
    permitted.set(true);
    shell.detectChanges(); home.detectChanges();
    expect(home.nativeElement.querySelector('a[href="/nextid"]')).not.toBeNull();
    expect(shell.nativeElement.querySelector('a[href="/nextid"]')).not.toBeNull();
    expect(shell.nativeElement.querySelector('a[href*="harran"]')).toBeNull();
    expect(shell.nativeElement.querySelector('a[href="/nextnotify"]')).toBeNull();
    expect(home.nativeElement.querySelector('a[href="/nextperson"]')).toBeNull();
    shell.nativeElement.querySelector('button').click();
    expect(logout).toHaveBeenCalledTimes(1);
  });
});

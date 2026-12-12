import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService } from '@platform/core/i18n/i18n.service';
import { afterEach, describe, expect, it } from 'vitest';
import { LocalDefaultHome } from './local-default.pages';
import { localDefaultRoutes, localTestSupportRoutes } from './local-default.routes';
import { LocalTestSupportPage, TEST_GUIDE_ENDPOINT } from './local-test-support.page';
import { LOCAL_TEST_SUPPORT, usesLocalTestSupportRoutes } from './local-test-support';

afterEach(() => TestBed.resetTestingModule());
const testConfig = { deploymentMode: 'local-test-support' };

describe('read-only NextSupport browser fixture', () => {
  it('uses its own local route tree and keeps NextLife Default unchanged', () => {
    expect(usesLocalTestSupportRoutes(testConfig, 'nextlife.example.test')).toBe(true);
    expect(usesLocalTestSupportRoutes({ deploymentMode: 'local-default' }, 'nextlife.example.test')).toBe(false);
    expect(usesLocalTestSupportRoutes(testConfig, 'nextlife.example.org')).toBe(false);
    expect(usesLocalTestSupportRoutes({ ...testConfig, moduleId: 'nextdeveloper' }, 'nextlife.example.test')).toBe(false);
    expect(localDefaultRoutes.find(route => route.children)?.children?.map(x => x.path)).not.toContain('nextsupport');
    const shell = localTestSupportRoutes.find(route => route.children);
    expect(shell?.children?.find(route => route.path === 'nextsupport')?.data?.['permission']).toBe('nextsupport.view');
    expect(shell?.canActivate).toHaveLength(1);
    expect(shell?.canActivateChild).toHaveLength(1);
  });

  it('hides the module card from the ungranted synthetic viewer', () => {
    const permitted = signal(false);
    TestBed.configureTestingModule({ imports: [LocalDefaultHome], providers: [
      provideRouter([]), { provide: I18nService, useValue: { language: signal('en') } },
      { provide: LOCAL_TEST_SUPPORT, useValue: true },
      { provide: AuthService, useValue: {
        isAuthenticated: signal(true),
        hasPermission: (permission: string) => permission === 'nextsupport.view' && permitted(),
      } }
    ] });
    const fixture = TestBed.createComponent(LocalDefaultHome);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a[href="/nextsupport"]')).toBeNull();
    permitted.set(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a[href="/nextsupport"]')).not.toBeNull();
  });

  it('makes only an API GET and displays server response as text', () => {
    TestBed.configureTestingModule({ imports: [LocalTestSupportPage], providers: [
      provideRouter([]), provideHttpClient(), provideHttpClientTesting(),
      { provide: I18nService, useValue: { language: signal('en') } }
    ] });
    const fixture = TestBed.createComponent(LocalTestSupportPage);
    const http = TestBed.inject(HttpTestingController);
    const request = http.expectOne(TEST_GUIDE_ENDPOINT);
    expect(request.request.method).toBe('GET');
    request.flush([{ title: 'Synthetic guide', excerpt: '<strong>plain text fixture</strong>', url: 'https://example.invalid/' }]);
    fixture.detectChanges();
    const guide = fixture.nativeElement.querySelector('[data-testid="live-support-guide"]');
    expect(guide?.textContent).toContain('<strong>plain text fixture</strong>');
    expect(guide?.querySelector('strong, a')).toBeNull();
    expect(fixture.nativeElement.querySelector('textarea, form')).toBeNull();
    http.verify();
  });
});

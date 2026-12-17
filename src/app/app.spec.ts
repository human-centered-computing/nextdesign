import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { AuthSessionService } from './nextdesign/services/auth-session.service';
import { AuthService, mapNextLifeToken } from '@platform/core/auth/auth.service';
import { APP_CONFIG } from '@platform/core/config/app-config';
import { routes } from './app.routes';

const config = { auth: { url: 'https://identity.example', realm: 'test', clientId: 'portal' } };

afterEach(() => TestBed.resetTestingModule());

describe('central frontend integration', () => {
  it('ignores the preview local-storage flag and uses the verified session', () => {
    localStorage.setItem('nd_nextid_session_v1', '1');
    const authenticated = signal(false);
    TestBed.configureTestingModule({ providers: [
      { provide: APP_CONFIG, useValue: config },
      { provide: AuthService, useValue: { isAuthenticated: authenticated, user: signal(null) } }
    ] });
    const adapter = TestBed.inject(AuthSessionService);
    expect(adapter.authenticated()).toBe(false);
    authenticated.set(true);
    expect(adapter.authenticated()).toBe(true);
    localStorage.removeItem('nd_nextid_session_v1');
  });

  it('sends sign-in and sign-out through the shared OIDC client', () => {
    const login = vi.fn(), logout = vi.fn();
    TestBed.configureTestingModule({ providers: [
      { provide: APP_CONFIG, useValue: config },
      { provide: AuthService, useValue: { isAuthenticated: signal(false), user: signal(null), login, logout } }
    ] });
    const adapter = TestBed.inject(AuthSessionService);
    adapter.signIn('/nextvoice'); adapter.signOut();
    expect(login).toHaveBeenCalledWith('/nextvoice');
    expect(logout).toHaveBeenCalledOnce();
    expect(adapter.authenticated()).toBe(false);
  });

  it('does not grant a module permission to an anonymous browser', () => {
    TestBed.configureTestingModule({ providers: [
      { provide: APP_CONFIG, useValue: config },
      { provide: AuthService, useValue: { isAuthenticated: signal(false), user: signal(null), hasPermission: () => true } }
    ] });
    expect(TestBed.inject(AuthSessionService).hasPermission('nextrole.view')).toBe(false);
  });

  it('keeps all protected module screens under authentication and permission guards', () => {
    const shell = routes.find(route => route.children);
    expect(shell?.canActivate?.length).toBeGreaterThan(0);
    expect(shell?.canActivateChild?.length).toBeGreaterThan(0);
    for (const path of ['nextvoice', 'nextrole', 'nextorg', 'nextai', 'nextdesign']) {
      expect(shell?.children?.some(route => route.path === path)).toBe(true);
    }
    expect(shell?.children?.find(route => route.path === 'nextdesign')?.data?.['permission']).toBe('nextdesign.view');
    expect(shell?.children?.find(route => route.path === 'nextsetup')?.data?.['permission']).toBe('nextlife.admin');
    expect(shell?.children?.find(route => route.path === 'module-results/:moduleId')?.data?.['permission']).toBe('nextresult.view');
  });

  it('uses the validating shared callback, without a preview sign-in shortcut', async () => {
    const callback = routes.find(route => route.path === 'auth/callback');
    const component = await callback!.loadComponent!();
    const { LoginCallbackComponent } = await import('@platform/core/auth/login-callback.component');
    expect(component).toBe(LoginCallbackComponent);
  });

  it('retains strict application realm roles for contribution access', () => {
    const user = mapNextLifeToken({ sub: 'reviewer', realm_access: { roles: ['nextcontribution.view'] } });
    expect(user.realmRoles).toContain('nextcontribution.view');
    expect(user.roles).not.toContain('nextlife.admin');
  });
});


describe('local NextShield management', () => {
  it('keeps management navigation separate from permission to see protected data', () => {
    const shell = routes.find(r => r.children);
    const management = shell?.children?.find(r => r.path === 'nextshield/manage');
    expect(management?.data?.['permission']).toBe('nextlife.admin');
    expect(management?.canActivate).toHaveLength(1);
    const canonicalRoutes = shell?.children?.filter(r => r.path === 'nextshield');
    expect(canonicalRoutes?.find(r => r.data?.['statusOnly'])?.data?.['permission']).toBe('nextlife.admin');
    expect(canonicalRoutes?.find(r => !r.data?.['statusOnly'])?.data?.['permission']).toBe('nextshield.view');
    const user = mapNextLifeToken({sub:'synthetic-admin',realm_access:{roles:['NEXTID_SUPERADMIN']}});
    const context = {userState:()=>user} as unknown as AuthService;
    expect(AuthService.prototype.hasPermission.call(context,'nextlife.admin')).toBe(true);
    expect(AuthService.prototype.hasPermission.call(context,'nextshield.view')).toBe(false);
  });
});

describe('NextContribution in the shared NextLife portal', () => {
  it('loads the guarded Angular page instead of reloading the same trailing-slash URL', () => {
    const route=routes.find(r=>r.children)?.children?.find(r=>r.path==='nextcontribution');
    expect(route?.data?.['permission']).toBe('nextcontribution.view');
    expect(route?.loadComponent).toBeTypeOf('function');
    expect(route?.component).toBeUndefined();
  });
});
describe('NextEthics local directory', () => {
  it('preserves the exact permission on the protected module', () => {
    const matches=routes.find(r=>r.children)?.children?.filter(r=>r.path==='nextethics')??[];
    expect(matches.some(r=>r.data?.['permission']==='nextethics.view'&&!r.data?.['publicDirectoryOnly'])).toBe(true);
    expect(matches.find(r=>r.data?.['publicDirectoryOnly'])?.data?.['permission']).toBe('nextlife.admin');
  });
});

describe('shared authenticated work surface', () => {
  it('keeps the Work Area, NextDesign and NextAPI on the shared surface without changing public entry routes', () => {
    const shell = routes.find(route => route.children);
    expect(shell?.canActivate).toHaveLength(1);
    expect(shell?.canActivateChild).toHaveLength(1);
    for (const path of ['home', 'nextdesign', 'nextapi', 'nextapi/:module']) {
      expect(shell?.children?.find(route => route.path === path)?.data?.['sharedWorkSurface']).toBe(true);
    }
    const api = shell?.children?.find(route => route.path === 'nextapi');
    expect(api?.data?.['permission']).toBe('nextlife.admin');
    expect(api?.canActivate).toHaveLength(1);
    for (const path of ['', 'auth/callback', '**']) {
      expect(routes.filter(route => route.path === path).every(route => route.data?.['sharedWorkSurface'] !== true)).toBe(true);
    }
    expect(shell?.children?.find(route => route.path === 'home/403')?.data?.['sharedWorkSurface']).not.toBe(true);
  });
});

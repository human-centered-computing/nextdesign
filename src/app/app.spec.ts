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
    for (const path of ['nextvoice', 'nextrole', 'nextorg', 'nextai', 'nextdesign', 'nextroadmap']) {
      expect(shell?.children?.some(route => route.path === path)).toBe(true);
    }
    expect(shell?.children?.find(route => route.path === 'nextdesign')?.data?.['permission']).toBe('nextdesign.view');
  });

  it('loads NextRoadmap with its permission and legacy home redirect', async () => {
    const children = routes.find(route => route.children)!.children!;
    const roadmap = children.find(route => route.path === 'nextroadmap')!;
    expect(roadmap.data?.['permission']).toBe('nextroadmap.view');
    const { NextRoadmapPageComponent } = await import('./pages/nextroadmap/nextroadmap.page');
    expect(await roadmap.loadComponent!()).toBe(NextRoadmapPageComponent);
    expect(children.find(route => route.path === 'home/nextroadmap')?.redirectTo).toBe('/nextroadmap');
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

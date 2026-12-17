import { HttpClient, HttpContext } from '@angular/common/http';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthSessionService } from './auth-session.service';
import { ModuleCatalogService } from './module-catalog.service';
import { NextLifePortalApiService } from './nextlife-portal-api.service';
import { ThemeService } from './theme.service';

afterEach(() => TestBed.resetTestingModule());

describe('confirmed module navigation', () => {
  it('falls back quietly from an absent Docker snapshot to the live registry', async () => {
    const checkedAt = new Date().toISOString();
    const get = vi.fn((url:string, _options:{context:HttpContext}) =>
      url.startsWith('/assets/local-docker-health/')
        ? throwError(() => ({ status:404 }))
        : of({ checkedAt, modules:[{id:'nextvoice'}] }));
    const confirmedActiveModules=signal(new Set<string>());
    TestBed.configureTestingModule({providers:[
      {provide:HttpClient,useValue:{get}},
      {provide:AuthSessionService,useValue:{authenticated:()=>true}},
      {provide:ModuleCatalogService,useValue:{
        confirmedActiveModules,offlineIds:signal([]),lastCheckedAt:signal(''),configuredHealthModules:()=>[],
      }},
      {provide:ThemeService,useValue:{}},
    ]});
    await TestBed.inject(NextLifePortalApiService).refreshLiveModuleRegistry();
    expect(get.mock.calls.map(([url])=>url)).toEqual([expect.stringContaining('local-docker-health/snapshot.json'),'/api/modules']);
    expect(get.mock.calls.every(([,options])=>options.context.get(SKIP_GLOBAL_ERROR_TOAST))).toBe(true);
    expect(confirmedActiveModules().has('nextvoice')).toBe(true);
  });

  it.each([true,false])('confirms NextOrg against the workspace endpoint (permitted: %s)', async permitted => {
    const checkedAt = new Date().toISOString();
    const get = vi.fn((url:string) => url.startsWith('/assets/local-docker-health/')
      ? of({ verified:true, source:'local-docker',checkedAt,states:{nextorg:'running',nextshield:'running'} })
      : of({ checkedAt, modules:[{id:'nextorg'}] }));
    const head = vi.fn((_url:string) => of(null));
    const hasPermission = vi.fn((permission:string) => permitted && permission==='nextorg.view');
    const confirmedActiveModules = signal(new Set<string>());
    TestBed.configureTestingModule({providers:[
      {provide:HttpClient,useValue:{get,head}},
      {provide:AuthSessionService,useValue:{authenticated:()=>true,hasPermission}},
      {provide:ModuleCatalogService,useValue:{
        confirmedActiveModules,offlineIds:signal([]),lastCheckedAt:signal(''),configuredHealthModules:()=>[],
      }},
      {provide:ThemeService,useValue:{}},
    ]});
    await TestBed.inject(NextLifePortalApiService).refreshLiveModuleRegistry();
    expect(confirmedActiveModules().has('nextorg')).toBe(permitted);
    expect(head.mock.calls.map(args=>args[0])).toEqual(permitted?['/api/nextorg/institutions']:[]);
  });

  it.each([true, false])('does not use protected feedback to confirm NextVoice (signed in: %s)', async signedIn => {
    const checkedAt = new Date().toISOString();
    const get = vi.fn((url: string) => url.startsWith('/assets/local-docker-health/')
      ? of({ verified: true, source: 'local-docker', checkedAt, states: { nextvoice: 'running', nextai: 'running', nextshield: 'running' } })
      : of({ checkedAt, modules: [{ id: 'nextvoice' }, { id: 'nextai' }] }));
    const head = vi.fn(() => of(null));
    const hasPermission = vi.fn(() => false);
    const confirmedActiveModules = signal(new Set<string>());
    TestBed.configureTestingModule({ providers: [
      { provide: HttpClient, useValue: { get, head } },
      { provide: AuthSessionService, useValue: { authenticated: () => signedIn, hasPermission } },
      { provide: ModuleCatalogService, useValue: {
        confirmedActiveModules, offlineIds: signal([]), lastCheckedAt: signal(''), configuredHealthModules: () => [],
      } },
      { provide: ThemeService, useValue: {} },
    ] });
    await TestBed.inject(NextLifePortalApiService).refreshLiveModuleRegistry();
    expect(confirmedActiveModules().has('nextvoice')).toBe(signedIn);
    expect(confirmedActiveModules().has('nextai')).toBe(false);
    expect(hasPermission).toHaveBeenCalledWith('nextai.view');
    expect(hasPermission).not.toHaveBeenCalledWith('nextvoice.view');
    expect(get.mock.calls.map(args => args[0])).not.toContain('/api/nextvoice/feedback');
    expect(head).not.toHaveBeenCalled();
  });
});

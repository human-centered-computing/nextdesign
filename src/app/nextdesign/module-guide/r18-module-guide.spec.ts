import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterOutlet, type ActivatedRouteSnapshot, type Route } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AuthService } from '@platform/core/auth/auth.service';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { routes } from '../../app.routes';
import { activeR18ModuleGuide } from './r18-module-guide';
import { R18ModuleGuideComponent } from './r18-module-guide.component';

const rows = routes.find(r => r.children?.some(child => child.path === 'home'))?.children ?? [];
function activated(routeConfig: Route | null, next?: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  return { routeConfig, firstChild: next ?? null } as unknown as ActivatedRouteSnapshot;
}
afterEach(() => TestBed.resetTestingModule());

@Component({ template: '<p>fixture page body</p>' })
class FixtureBody {}
@Component({
  imports:[RouterOutlet, R18ModuleGuideComponent],
  template:'@if (guide(); as brief) { <nd-r18-module-guide [guide]="brief" /> } <router-outlet />',
})
class FixtureShell {
  private readonly router=inject(Router);
  private readonly auth=inject(AuthService);
  guide() {
    return activeR18ModuleGuide(this.router.routerState.snapshot.root,
      this.auth.isAuthenticated(), permission => this.auth.hasPermission(permission), 'en');
  }
}

describe('R18 guidance on existing module pages', () => {
  it('marks concrete authorized page configurations, not Home, redirects or placeholders', () => {
    const baseline = [ 'nextai','nextcontribution','nextdesign','nextdocs','nextid','nextlog','nextmonitor',
      'nextnotify','nextorg','nextproject','nextresult','nextroadmap','nextrole','nextstorage',
      'nextsupport','nextvoice','nextvoicecenter','nextvoiceresponse','nextvote','nextsetup','nextapi',
      'nextethics','nextshield' ];
    for (const path of baseline) {
      const row = rows.find(r => r.path === path && r.data?.['r18ModuleGuide']);
      expect(row?.loadComponent, path).toBeTypeOf('function');
      expect(activeR18ModuleGuide(activated(null, activated(row!)), true, () => true, 'en')?.module.toLowerCase(), path).toBe(path);
    }
    for (const path of ['home','home/403','nextcode','nextledger','nextmessage','nexthuman','nextflow','nexttask','nextarchive','nextdeveloper/docs','nextshield/manage']) {
      for (const row of rows.filter(r => r.path === path)) {
        expect(activeR18ModuleGuide(activated(row), true, () => true, 'en'),path).toBeUndefined();
      }
    }
    for (const row of rows.filter(r => r.data?.['publicDirectoryOnly'] || r.data?.['statusOnly'] || r.redirectTo)) {
      expect(activeR18ModuleGuide(activated(row), true, () => true, 'en'),row.path).toBeUndefined();
    }
  });
  it('checks current permission and ignores URL-only or unmarked child routes', () => {
    const row = rows.find(r => r.path === 'nextproject')!;
    const check = vi.fn(() => false);
    expect(activeR18ModuleGuide(activated(row), false, check, 'en')).toBeUndefined();
    expect(check).not.toHaveBeenCalled();
    expect(activeR18ModuleGuide(activated(row), true, check, 'en')).toBeUndefined();
    expect(check).toHaveBeenCalledWith('nextproject.view');
    expect(activeR18ModuleGuide(activated({ path:'nextproject', data:{title:'NextProject'} }),true,()=>true,'en')).toBeUndefined();
    expect(activeR18ModuleGuide(activated(row, activated({ path:'unknown-child' })),true,()=>true,'en')).toBeUndefined();
  });
  it('navigates the real route patterns under the original shell authentication and permission guards', async () => {
    let projectPermission = false;
    const shell = routes.find(r => r.children === rows)!;
    const fixtureRows = rows.filter(r => ['nextvoice','nextproject','home/403'].includes(r.path ?? ''))
      .map(r => ({ ...r, loadComponent:undefined, component:FixtureBody }));
    TestBed.configureTestingModule({ providers: [
      provideRouter([{...shell, component:FixtureShell, children:fixtureRows}]),
      {provide: AuthService, useValue:{
        requireAuthentication:async () => true, initialize:async () => true, isAuthenticated:() => true,
        hasPermission:(p?:string) => !p || (p==='nextproject.view' && projectPermission),
      }},
    ] });
    const fixture = await RouterTestingHarness.create();
    await fixture.navigateByUrl('/nextvoice');
    expect(fixture.routeNativeElement?.querySelector('nd-r18-module-guide h2')?.textContent).toContain('NextVoice');
    await fixture.navigateByUrl('/nextproject');
    expect(TestBed.inject(Router).url).toBe('/home/403');
    expect(fixture.routeNativeElement?.querySelector('nd-r18-module-guide')).toBeNull();
    projectPermission = true;
    await fixture.navigateByUrl('/nextproject');
    expect(fixture.routeNativeElement?.querySelector('nd-r18-module-guide h2')?.textContent).toContain('NextProject');
  });
  it('mounts guide with distinct copy, native disclosure, no actions and labelled language fallback', () => {
    TestBed.configureTestingModule({ imports: [R18ModuleGuideComponent] });
    const fixture = TestBed.createComponent(R18ModuleGuideComponent);
    const mount = (path: string, lang: string) => {
      const row = rows.find(r => r.path === path)!;
      fixture.componentRef.setInput('guide', activeR18ModuleGuide(activated(row), true, () => true, lang));
      fixture.detectChanges();
      return fixture.nativeElement as HTMLElement;
    };
    const voice = mount('nextvoice','tr');
    expect(voice.querySelector('h2')?.textContent).toContain('NextVoice: Amaç');
    expect(voice.querySelector('section')?.getAttribute('lang')).toBe('tr');
    expect(voice.querySelector('summary')?.textContent).toContain('Bu modül nasıl kullanılır?');
    expect(voice.querySelector('details')?.open).toBe(false);
    expect(voice.textContent).toContain('Hizmet durumunu bildirmez');
    expect(voice.querySelector('a,button,form,[role="status"]')).toBeNull();
    const before = voice.textContent;
    const project = mount('nextproject','ar');
    expect(project.querySelector('section')?.getAttribute('lang')).toBe('en');
    expect(project.querySelector('section')?.getAttribute('dir')).toBe('ltr');
    expect(project.querySelector('h2')?.textContent).toContain('NextProject: Purpose');
    expect(project.textContent).toContain('What would show that it worked?');
    expect(project.textContent).not.toEqual(before);
  });
});

import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NextRoadmapPageComponent } from './nextroadmap.page';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { I18nService } from '../../nextdesign/services/i18n.service';

describe('NextRoadmap module details', () => {
  const lang = signal<'tr' | 'en' | 'de' | 'ar'>('tr');
  const modules = signal([
    { id: 'nextid', name: 'NextID', icon: 'ID', sectionKey: 'nav.section.identity', maturity: 'active-pilot', descKey: 'short.id' },
    { id: 'nextperson', name: 'NextPerson', icon: 'P', sectionKey: 'nav.section.analysis', maturity: 'planned', descKey: 'short.person' }
  ]);
  beforeEach(() => {
    lang.set('tr');
    TestBed.configureTestingModule({ imports: [NextRoadmapPageComponent], providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(),
      { provide: ModuleCatalogService, useValue: { modules, loaded: signal(true) } },
      { provide: I18nService, useValue: { lang, legacyLanguage: lang, t: (key: string) => key } }
    ] });
  });
  afterEach(() => {
    TestBed.inject(HttpTestingController).match('/assets/deployment-versions.json').forEach(request => request.flush({}, {status: 503, statusText: 'Unavailable'}));
    TestBed.resetTestingModule();
  });
  it('renders readable details with separate baseline/candidate columns and evidence links', () => {
    const fixture = TestBed.createComponent(NextRoadmapPageComponent); fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelectorAll('details')).toHaveLength(2);
    const first = root.querySelector('article')!;
    expect(first.textContent).toContain('roadmap.purpose.nextid');
    expect(first.textContent).toContain('25.0.5.1 LTS');
    expect(first.textContent).toContain('Apache-2.0');
    expect(first.querySelector('th[scope="col"]')).toBeTruthy();
    expect(first.querySelector('a[href$="/NextID/TECHNOLOGY-VERSIONS.md"]')).toBeTruthy();
    expect(root.querySelectorAll('article')[1].textContent).toContain('roadmap.profile.unknownTech');
    expect(first.querySelector('a[href="/module-contributions/nextid"]')).toBeTruthy();
    expect(first.querySelector('a[href="/module-results/nextid"]')).toBeTruthy();
    expect(first.querySelector('a[href="/nextdeveloper/nextid"]')).toBeTruthy();
    expect(root.querySelector('a[href="/nextdeveloper/standards"]')).toBeTruthy();
    expect(root.querySelector('a[href="/nextdeveloper/technology-upgrade"]')).toBeTruthy();
    expect(root.querySelectorAll('article')[1].querySelector('a[href="/nextdeveloper/nextperson"]')).toBeTruthy();
    expect(root.querySelectorAll('article')[1].querySelector('a[href="/module-results/nextperson"]')).toBeTruthy();
  });
  it('marks the English detailed description fallback when Arabic is selected', () => {
    lang.set('ar');
    const fixture = TestBed.createComponent(NextRoadmapPageComponent); fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.textContent).toContain('roadmap.profile.englishPurpose');
    expect(root.querySelector('.mod-desc')?.getAttribute('lang')).toBe('en');
    expect(root.querySelector('.mod-desc')?.getAttribute('dir')).toBe('ltr');
  });
  it('shows installed versions only from the separate verified runtime record', () => {
    const fixture = TestBed.createComponent(NextRoadmapPageComponent); fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('/assets/deployment-versions.json').flush({
      schemaVersion: 1, checkedAt: '2026-12-04T19:00:00+03:00', notes: [],
      components: [{id: 'java', name: 'Java', version: '25.0.5.1', target: '25 LTS', sourceRevision: 'a'.repeat(40)}]
    }); fixture.detectChanges();
    const section = fixture.nativeElement.querySelector('.runtime-inventory');
    expect(section.textContent).toContain('25.0.5.1');
    expect(section.querySelector('code').textContent.trim()).toBe('a'.repeat(12));
    expect(fixture.nativeElement.querySelectorAll('article')).toHaveLength(2);
  });
  it('keeps installed versions unavailable when the runtime endpoint fails', () => {
    const fixture = TestBed.createComponent(NextRoadmapPageComponent); fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('/assets/deployment-versions.json').flush({}, {status: 503, statusText: 'Unavailable'});
    fixture.detectChanges();
    expect(fixture.componentInstance.runtimeState()).toBe('unavailable');
    expect(fixture.nativeElement.querySelector('.runtime-inventory table')).toBeNull();
    expect(fixture.nativeElement.querySelector('.runtime-inventory').textContent).toContain('roadmap.runtime.unavailable');
  });
  it('rejects incomplete source-only records instead of calling them installed', () => {
    const fixture = TestBed.createComponent(NextRoadmapPageComponent); fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('/assets/deployment-versions.json').flush({schemaVersion: 1, checkedAt: '2026-12-04', components: [{id: 'java', name: 'Java'}]});
    expect(fixture.componentInstance.runtime()).toBeNull();
    expect(fixture.componentInstance.runtimeState()).toBe('unavailable');
  });

});

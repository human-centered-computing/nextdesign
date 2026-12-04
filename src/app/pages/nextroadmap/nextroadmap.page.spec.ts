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
    TestBed.configureTestingModule({ imports: [NextRoadmapPageComponent], providers: [
      { provide: ModuleCatalogService, useValue: { modules, loaded: signal(true) } },
      { provide: I18nService, useValue: { lang, t: (key: string) => key } }
    ] });
  });
  afterEach(() => TestBed.resetTestingModule());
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
  });
  it('marks the English detailed description fallback when Arabic is selected', () => {
    lang.set('ar');
    const fixture = TestBed.createComponent(NextRoadmapPageComponent); fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.textContent).toContain('roadmap.profile.englishPurpose');
    expect(root.querySelector('.mod-desc')?.getAttribute('lang')).toBe('en');
    expect(root.querySelector('.mod-desc')?.getAttribute('dir')).toBe('ltr');
  });
});

import { ROADMAP_REVIEW_ORDER, neighboringReviews, roadmapReview, reviewSource } from './module-roadmap-review';
import { LOCAL_MODULE_IDS } from './local-module-inventory';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { ModuleDesignPage } from './module-design.page';
import { ModuleDesignAccess } from './module-design-access';
import { describe, expect, it } from 'vitest';
import { MODULE_DESIGNS, MODULE_DESIGN_BY_ID } from './module-design.registry';
import { canOpenModuleDesigns, isLocalPreviewIdentity } from './module-design-access';
describe('local NextLife module design directory', () => {
  it('indexes each bilingual module design exactly once with distinct example layouts', () => {
    expect(MODULE_DESIGNS).toHaveLength(66);
    expect(MODULE_DESIGN_BY_ID.size).toBe(66);
    expect(LOCAL_MODULE_IDS).toHaveLength(62);
    for (const id of LOCAL_MODULE_IDS) expect(MODULE_DESIGN_BY_ID.has(id)).toBe(true);
    expect(MODULE_DESIGNS.filter(view => view.kind === 'catalog')).toHaveLength(60);
    expect(new Set(MODULE_DESIGNS.map(view => view.layout)).size).toBe(6);
    for (const view of MODULE_DESIGNS) {
      expect(MODULE_DESIGN_BY_ID.get(view.name.toLowerCase())).toBe(view);
      expect(view.en.purpose && view.tr.purpose && view.example.sample.length && view.exampleTr.sample.length).toBeTruthy();
      expect(view.en.acceptance && view.tr.acceptance).toBeTruthy();
    }
  });
  it('matches all 66 designs to ordered NextRoadmap records and safe related links', () => {
    expect(ROADMAP_REVIEW_ORDER).toEqual(MODULE_DESIGNS.map(view => view.name.toLowerCase()));
    expect(neighboringReviews('nextlife')).toEqual({ previous: undefined, next: 'nextdesign' });
    expect(neighboringReviews('nextwater')).toEqual({ previous: 'nextiot', next: undefined });
    for (const [i, id] of ROADMAP_REVIEW_ORDER.entries()) {
      const review = roadmapReview(id)!;
      expect(review.order).toBe(i + 1);
      expect(review.criterion.length).toBeGreaterThan(15);
      expect(reviewSource(review)).toMatch(/^https:\/\/github\.com\/human-centered-computing\/nextroadmap\//);
      expect(review.contacts.every(item => item !== id && MODULE_DESIGN_BY_ID.has(item))).toBe(true);
    }
    expect(roadmapReview('nextwater')?.criterion).toContain('olası kaçak');
  });
  it('recognizes the legacy administrator only when the local preview issuer and raw realm claim match', () => {
    const local = { url: 'http://nextlife.localhost/id/', realm: 'nextlife', clientId: 'nextlife-web' };
    expect(isLocalPreviewIdentity(local)).toBe(true);
    expect(isLocalPreviewIdentity({...local,url:'https://nextid.harran.edu.tr/'})).toBe(false);
    expect(isLocalPreviewIdentity({...local,url:'http://nextlife.localhost:8080/id/'})).toBe(false);
    expect(isLocalPreviewIdentity({...local,realm:'master'})).toBe(false);
    expect(isLocalPreviewIdentity({...local,clientId:'some-other-client'})).toBe(false);
    expect(canOpenModuleDesigns('nextlife.localhost', false, true, ['nextlife.admin'], true)).toBe(true);
    expect(canOpenModuleDesigns('nextlife.localhost', false, true, ['NEXTID_ADMIN', 'NEXTID_APP_SUPERADMIN'], true)).toBe(false);
    expect(canOpenModuleDesigns('nextlife.localhost', false, false, ['nextlife.admin'], true)).toBe(false);
    expect(canOpenModuleDesigns('nextlife.harran.edu.tr', false, true, ['nextlife.admin'], true)).toBe(false);
  });
  it('requires a real authenticated realm Superadmin in the shared localhost shell', () => {
    expect(canOpenModuleDesigns('nextlife.localhost', false, true, ['NEXTID_SUPERADMIN'])).toBe(true);
    expect(canOpenModuleDesigns('nextlife.localhost', false, true, ['NEXTID_ADMIN','NEXTID_APP_SUPERADMIN','nextlife.admin'])).toBe(false);
    expect(canOpenModuleDesigns('nextlife.localhost', false, false, ['NEXTID_SUPERADMIN'])).toBe(false);
    expect(canOpenModuleDesigns('nextlife.localhost', true, true, ['NEXTID_SUPERADMIN'])).toBe(false);
    expect(canOpenModuleDesigns('nextlife.harran.edu.tr', false, true, ['NEXTID_SUPERADMIN'])).toBe(false);
  });
});

describe('module design previews in an Angular browser fixture', () => {
  it('renders all 66 linked views and withholds content immediately when access is lost', () => {
    sessionStorage.removeItem('nextlife.workspace.detail-mode');
    const allowed = signal(true);
    const params = new BehaviorSubject(convertToParamMap({}));
    TestBed.configureTestingModule({
      imports: [ModuleDesignPage],
      providers: [
        provideRouter([]),
        { provide: ModuleDesignAccess, useValue: { allowed } },
        { provide: ActivatedRoute, useValue: { paramMap: params } },
        { provide: I18nService, useValue: { lang: signal('tr') } },
      ],
    });
    const fixture = TestBed.createComponent(ModuleDesignPage);
    const page: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    expect(page.querySelectorAll('.catalog a')).toHaveLength(66);
    for (const [scope,count] of [['local',62], ['extra',4], ['all',66]] as const) {
      page.querySelector<HTMLButtonElement>('[data-scope="'+scope+'"]')!.click();
      fixture.detectChanges();
      expect(page.querySelectorAll('.catalog a')).toHaveLength(count);
    }

    fixture.componentInstance.query.set('NextTeach');
    fixture.detectChanges();
    expect(page.querySelectorAll('.catalog a')).toHaveLength(1);
    const search = page.querySelector<HTMLInputElement>('input[type="search"]')!;
    const indexDetails = page.querySelector<HTMLElement>('#module-design-catalog-detail')!;
    expect(indexDetails.hidden).toBe(true);
    page.querySelector<HTMLButtonElement>('[data-detail-mode="detailed"]')!.click();
    fixture.detectChanges();
    expect(indexDetails.hidden).toBe(false);
    expect(page.querySelector('input[type="search"]')).toBe(search);
    expect(search.value).toBe('NextTeach');
    expect(page.querySelectorAll('.catalog a')).toHaveLength(1);
    page.querySelector<HTMLButtonElement>('[data-detail-mode="simple"]')!.click();
    fixture.detectChanges();
    for (const design of MODULE_DESIGNS) {
      params.next(convertToParamMap({ moduleDesignId: design.name.toLowerCase() }));
      fixture.detectChanges();
      const existing = page.querySelector('article');
      expect(page.querySelector('h1')?.textContent?.trim()).toBe(design.name);
      expect(existing?.textContent).toContain(design.exampleTr.title);
      const sampleAction = page.querySelector<HTMLButtonElement>('[aria-controls="design-simulation"]')!;
      expect(sampleAction.textContent).toContain('Kontrol ölçütünü göster');
      expect(sampleAction.getAttribute('aria-expanded')).toBe('false');
      sampleAction.click();
      fixture.detectChanges();
      expect(page.querySelector('#design-simulation')?.textContent).toContain(design.tr.acceptance);
      expect(page.querySelector('#design-simulation')?.textContent).toContain('veri gönderilmedi');
      expect(page.querySelector('.help-link')?.getAttribute('href')).toBe('/nextsupport/' + design.name.toLowerCase());

      const details = page.querySelector<HTMLElement>('#module-design-detail')!;
      expect(details.hidden).toBe(true);
      expect(page.querySelector('.quick-guide')?.textContent).toContain(design.tr.boundary);
      page.querySelector<HTMLButtonElement>('[data-detail-mode="detailed"]')!.click();
      fixture.detectChanges();
      expect(details.hidden).toBe(false);
      expect(details.textContent).toContain(design.tr.acceptance);
      expect(details.textContent).toContain(design.exampleTr.action);
      expect(sampleAction.getAttribute('aria-expanded')).toBe('true');
      const source = page.querySelector<HTMLAnchorElement>('.design-review-nav a[target="_blank"]')!;
      expect(source.href).toContain('ebef93e27959deb33b7fc6be651f74735d8abbca');
      expect(details.textContent).toContain(roadmapReview(design.name.toLowerCase())!.criterion);

      expect(page.querySelector('article')).toBe(existing);
      expect(page.querySelector('[data-detail-mode="detailed"]')?.getAttribute('aria-pressed')).toBe('true');
      page.querySelector<HTMLButtonElement>('[data-detail-mode="simple"]')!.click();
      fixture.detectChanges();
      expect(details.hidden).toBe(true);
    }
    params.next(convertToParamMap({ moduleDesignId: 'not-a-module' }));
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toContain('bulunamadı');
    allowed.set(false);
    fixture.detectChanges();
    expect(page.querySelector('.designs')).toBeNull();
  });
});

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { ModuleDesignPage } from './module-design.page';
import { ModuleDesignAccess } from './module-design-access';
import { describe, expect, it } from 'vitest';
import { MODULE_DESIGNS, MODULE_DESIGN_BY_ID } from './module-design.registry';
import { canOpenModuleDesigns } from './module-design-access';
describe('local NextLife module design directory', () => {
  it('indexes each bilingual module design exactly once with distinct example layouts', () => {
    expect(MODULE_DESIGNS).toHaveLength(66);
    expect(MODULE_DESIGN_BY_ID.size).toBe(66);
    expect(MODULE_DESIGNS.filter(view => view.kind === 'catalog')).toHaveLength(60);
    expect(new Set(MODULE_DESIGNS.map(view => view.layout)).size).toBe(6);
    for (const view of MODULE_DESIGNS) {
      expect(MODULE_DESIGN_BY_ID.get(view.name.toLowerCase())).toBe(view);
      expect(view.en.purpose && view.tr.purpose && view.example.sample.length).toBeTruthy();
      expect(view.en.acceptance && view.tr.acceptance).toBeTruthy();
    }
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
    fixture.componentInstance.query.set('NextTeach');
    fixture.detectChanges();
    expect(page.querySelectorAll('.catalog a')).toHaveLength(1);
    for (const design of MODULE_DESIGNS) {
      params.next(convertToParamMap({ moduleDesignId: design.name.toLowerCase() }));
      fixture.detectChanges();
      expect(page.querySelector('h1')?.textContent?.trim()).toBe(design.name);
      expect(page.querySelector('article')?.textContent).toContain(design.example.title);
      expect(page.querySelector('aside')?.textContent).toContain(design.tr.acceptance);
    }
    params.next(convertToParamMap({ moduleDesignId: 'not-a-module' }));
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toContain('bulunamadı');
    allowed.set(false);
    fixture.detectChanges();
    expect(page.querySelector('.designs')).toBeNull();
  });
});

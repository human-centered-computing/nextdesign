import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { MODULE_DESIGNS } from '../module-designs/module-design.registry';
import { MODULE_PURPOSE_BY_ID, MODULE_PURPOSES } from './module-purposes';
import { SupportPageComponent } from './nextsupport.page';

describe('NextSupport module purposes', () => {
  it('has one Turkish purpose matching each reviewed design, without examples or access rules', () => {
    expect(MODULE_PURPOSE_BY_ID.size).toBe(66);
    expect(MODULE_PURPOSES).toHaveLength(66);
    for (const design of MODULE_DESIGNS) {
      expect(MODULE_PURPOSE_BY_ID.get(design.name.toLowerCase())).toEqual({
        id: design.name.toLowerCase(), name: design.name, family: design.family, description: design.tr.purpose,
      });
    }
  });

  it('renders the list, supports search, and shows direct guides without implying access', () => {
    const empty = convertToParamMap({});
    const params = new BehaviorSubject(empty);
    const role = {id: 'nextrole', name: 'NextRole', maturity: 'active-pilot'};
    TestBed.configureTestingModule({
      imports: [SupportPageComponent],
      providers: [
        provideRouter([]),
        {provide: ActivatedRoute, useValue: {paramMap: params, queryParamMap: new BehaviorSubject(empty), snapshot: {paramMap: empty, queryParamMap: empty}}},
        {provide: ModuleCatalogService, useValue: {loaded: () => true, modules: () => [role], findById: (id: string) => id === role.id ? role : undefined}},
      ],
    });
    const fixture = TestBed.createComponent(SupportPageComponent);
    const host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    expect(host.querySelectorAll('.module-guide')).toHaveLength(67);
    expect(host.querySelector('.module-guide a[href="/nextsupport/nexthealthy"]')).not.toBeNull();
    const search = host.querySelector('input')!;
    search.value = 'nextwater';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(host.querySelectorAll('.module-guide')).toHaveLength(1);
    expect(host.querySelector('.module-guide a')?.getAttribute('href')).toBe('/nextsupport/nextwater');
    params.next(convertToParamMap({moduleId: 'nextwater'}));
    fixture.detectChanges();
    expect(host.textContent).toContain('NextWater ne işe yarar?');
    expect(host.textContent).toContain('modülün kurulu olduğunu');
    expect(host.querySelector('.guide ol')).toBeNull();
    params.next(convertToParamMap({moduleId: 'nextrole'}));
    fixture.detectChanges();
    expect(host.textContent).toContain('Kimin, hangi kurumda, hangi işlemi yapabileceğini belirler.');
    expect(host.querySelectorAll('.guide ol li')).toHaveLength(3);
  });
});

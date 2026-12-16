import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { I18nService as PlatformI18n } from '@platform/core/i18n/i18n.service';
import { ToastService } from '@platform/core/notifications/toast.service';
import { apiErrorInterceptor } from '@platform/core/http/api-error.interceptor';
import { vi } from 'vitest';
import { NextShieldSyntheticComponent, SHIELD_SYNTHETIC } from './nextshield-synthetic.component';

afterEach(()=>TestBed.resetTestingModule());

describe('NextShield synthetic two-step test',()=>{
  it('posts a fixed fixture then the exact three texts, mode and receipt',async()=>{
    TestBed.configureTestingModule({imports:[NextShieldSyntheticComponent],providers:[
      provideHttpClient(),provideHttpClientTesting(),{provide:I18nService,useValue:{lang:signal('tr')}}
    ]});
    const component=TestBed.createComponent(NextShieldSyntheticComponent).componentInstance;
    Object.defineProperty(component,'local',{value:true});
    const http=TestBed.inject(HttpTestingController);
    await component.restore();
    http.expectNone(SHIELD_SYNTHETIC.restore);
    component.changeMode('strict');
    const editedOriginal='E-posta: test-edited@example.invalid\nKurum üyeliği: Fixture Team';
    component.editOriginal(editedOriginal);
    const mask=component.mask();
    const maskRequest=http.expectOne({url:SHIELD_SYNTHETIC.mask,method:'POST'});
    expect(maskRequest.request.body).toEqual({fixtureId:'contact',mode:'strict',text:editedOriginal});
    const a='[NS_PII_00000000000000000000000000000000_0001]';
    const b='[NS_PII_00000000000000000000000000000000_0002]';
    const data={original:editedOriginal,masked:'E-posta: '+a+'\nKurum üyeliği: '+b,receipt:'test-only',mode:'strict'};
    maskRequest.flush(data);
    await mask;
    expect(component.processed()).toBe('Kullanıcının e-posta adresi '+a+' olup '+b+' kurumuna üyeliği bulunmaktadır.');
    component.setProcessed(a+' '+a);
    await component.restore();
    http.expectNone(SHIELD_SYNTHETIC.restore);
    component.maskCopy.set('Düzenlenebilir kopya');
    const phrasing='E-posta adresi '+a+' ve kurum üyeliği '+b+'.';
    component.setProcessed(phrasing);
    const restore=component.restore();
    const restoreRequest=http.expectOne({url:SHIELD_SYNTHETIC.restore,method:'POST'});
    expect(restoreRequest.request.body).toEqual({...data,processed:phrasing});
    restoreRequest.flush({restored:'Rapor: Fixture'});
    await restore;
    expect(component.restored()).toBe('Rapor: Fixture');
    component.editOriginal('E-posta: test-changed@example.invalid\nKurum üyeliği: Fixture Team');
    expect(component.job()).toBeNull();
    expect(component.restored()).toBe('');
    http.verify();
  });
});

describe('NextShield synthetic error feedback through the actual interceptor', () => {
  it.each([
    [401, 'local administrator session'],
    [403, 'local administrator session'],
    [422, 'outside this synthetic test'],
    [502, 'test API is unavailable'],
    [503, 'test API is unavailable'],
    [504, 'test API is unavailable'],
  ])('reports status %s safely without displaying service payloads', async (status, message) => {
    const toast = { error: vi.fn() };
    TestBed.configureTestingModule({ imports: [NextShieldSyntheticComponent], providers: [
      provideHttpClient(withInterceptors([apiErrorInterceptor])), provideHttpClientTesting(),
      { provide: I18nService, useValue: { lang: signal('en') } },
      { provide: PlatformI18n, useValue: { language: () => 'en' } },
      { provide: ToastService, useValue: toast },
    ] });
    const component = TestBed.createComponent(NextShieldSyntheticComponent).componentInstance;
    Object.defineProperty(component, 'local', { value: true });
    const http = TestBed.inject(HttpTestingController);
    const result = component.mask();
    http.expectOne(SHIELD_SYNTHETIC.mask).flush({ detail: 'fixture backend diagnostic' }, { status, statusText: 'Fixture' });
    await result;
    expect(component.notice()).toContain(message);
    expect(component.notice()).not.toContain('fixture backend diagnostic');
    expect(component.job()).toBeNull();
    expect(component.running()).toBe(false);
    expect(toast.error).not.toHaveBeenCalled();
    http.verify();
  });
});

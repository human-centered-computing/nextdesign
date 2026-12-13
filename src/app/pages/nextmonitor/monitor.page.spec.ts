import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { NextMonitorPage } from './monitor.page';

describe('NextMonitor operations cards', () => {
  const control = '/api/nextmonitor/pilot';
  const evidence = (state: string) => ({runtime:'local-pilot', target:'synthetic-a', permitted:true, state});
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({imports:[NextMonitorPage], providers:[
      provideRouter([]), provideHttpClient(), provideHttpClientTesting(),
      {provide:AuthSessionService, useValue:{hasPermission:(permission:string) => permission === 'fixture.view'}},
      {provide:I18nService, useValue:{lang:() => 'tr',legacyLanguage:() => 'tr',dir:() => 'ltr'}},
      {provide:ModuleCatalogService, useValue:{loaded:() => true, modules:() => [
        {id:'seen', name:'Seen', permission:'fixture.view', description:'Health detail', route:'/seen'},
        {id:'missing', name:'Missing', permission:'fixture.view', description:'Unknown detail', route:'/missing'},
        {id:'private', name:'Private', permission:'fixture.private', route:'/private'},
      ]}}
    ]});
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('starts with permission-filtered health and makes no pilot call on page load', () => {
    const fixture = TestBed.createComponent(NextMonitorPage);
    http.expectNone(control);
    http.expectOne('/api/modules').flush({modules:[{id:'seen'},{id:'private'}]});
    fixture.detectChanges();
    const [seen, missing] = fixture.nativeElement.querySelectorAll('li');
    expect(fixture.nativeElement.querySelectorAll('li').length).toBe(2);
    expect(seen.dataset.state).toBe('available');
    expect(missing.dataset.state).toBe('unknown');
    expect(missing.textContent).toContain('Doğrulanamadı');
    const accordion = missing.querySelector('.module-summary');
    accordion.click();
    fixture.detectChanges();
    expect(accordion.getAttribute('aria-expanded')).toBe('true');
    expect(missing.querySelector('#monitor-details-missing').hidden).toBe(false);
    expect(missing.textContent).toContain('Unknown detail');
    expect(fixture.componentInstance.counts()).toEqual({total:2,available:1,unknown:1});
    fixture.componentInstance.scope.set('unknown');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('li').length).toBe(1);
    expect(fixture.nativeElement.querySelector('li').textContent).toContain('Missing');
    http.expectNone(control);
  });

  it('fails closed on malformed registry contents without keeping stale health', () => {
    const fixture = TestBed.createComponent(NextMonitorPage);
    http.expectOne('/api/modules').flush({modules:[{id:'seen'}]});
    fixture.componentInstance.refresh();
    http.expectOne('/api/modules').flush({modules:[null]});
    fixture.detectChanges();
    expect(fixture.componentInstance.error()).toBe(true);
    expect(fixture.componentInstance.counts().available).toBe(0);
    expect(fixture.nativeElement.querySelector('[role=alert]').textContent).toContain('doğrulanamadı');
  });

  it('keeps confirmed test controls out of the health list and requires an explicit check', () => {
    const fixture = TestBed.createComponent(NextMonitorPage);
    http.expectOne('/api/modules').flush({modules:[]});
    fixture.detectChanges();
    const diagnostics = fixture.nativeElement.querySelector('.diagnostics');
    expect(diagnostics.open).toBe(false);
    const check = diagnostics.querySelector('button');
    check.click();
    http.expectOne({url:control,method:'GET'}).flush({runtime:'disabled',permitted:false});
    fixture.detectChanges();
    expect(diagnostics.querySelectorAll('button').length).toBe(1);
    check.click();
    http.expectOne({url:control,method:'GET'}).flush(evidence('active'));
    fixture.detectChanges();
    const action = diagnostics.querySelectorAll('button')[1];
    expect(action.textContent).toContain('Durdur');
    action.click();
    fixture.detectChanges();
    expect(action.getAttribute('aria-disabled')).toBe('true');
    const stop = http.expectOne({url:control, method:'POST'});
    expect(stop.request.body).toEqual({action:'stop'});
    stop.flush(evidence('stopped'));
    fixture.detectChanges();
    expect(diagnostics.querySelectorAll('button')[1].textContent).toContain('Başlat');
  });
});

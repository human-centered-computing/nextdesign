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

  it('separates health details from controls and never guesses catalog absence is stopped or not installed', () => {
    const fixture = TestBed.createComponent(NextMonitorPage);
    http.expectOne(control).flush(evidence('active'));
    http.expectOne('/api/modules').flush({modules:[{id:'seen'}]});
    fixture.detectChanges();
    const [pilot, seen, missing] = fixture.nativeElement.querySelectorAll('li');
    expect(fixture.nativeElement.querySelectorAll('li').length).toBe(3);
    expect(seen.dataset.state).toBe('running');
    expect(missing.dataset.state).toBe('unknown');
    expect(missing.textContent).toContain('Doğrulanamadı');
    const accordion = missing.querySelector('.module-summary');
    expect(accordion.type).toBe('button');
    accordion.click();
    fixture.detectChanges();
    expect(accordion.getAttribute('aria-expanded')).toBe('true');
    expect(missing.querySelector('#monitor-details-missing').hidden).toBe(false);
    expect(missing.textContent).toContain('Unknown detail');
    expect(pilot.dataset.state).toBe('running');
    http.expectNone(control);
  });

  it('keeps confirmed control separate and renders stopped only after server response', () => {
    const fixture = TestBed.createComponent(NextMonitorPage);
    http.expectOne(control).flush(evidence('active'));
    http.expectOne('/api/modules').flush({modules:[]});
    fixture.detectChanges();
    const pilot = fixture.nativeElement.querySelector('li');
    const action = pilot.querySelector('.card-actions button');
    expect(action.textContent).toContain('Durdur');
    action.click();
    fixture.detectChanges();
    expect(action.getAttribute('aria-disabled')).toBe('true');
    expect(pilot.dataset.state).toBe('running');
    const stop = http.expectOne({url:control, method:'POST'});
    expect(stop.request.body).toEqual({action:'stop'});
    stop.flush(evidence('stopped'));
    fixture.detectChanges();
    expect(pilot.dataset.state).toBe('stopped');
    expect(pilot.querySelector('.card-actions button')).toBe(action);
    expect(action.textContent).toContain('Başlat');
  });
});

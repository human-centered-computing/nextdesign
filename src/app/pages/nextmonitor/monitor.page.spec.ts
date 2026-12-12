import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@platform/core/config/app-config';
import { provideRouter } from '@angular/router';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { NextMonitorPage } from './monitor.page';

describe('NextMonitor operations cards', () => {
  const control = '/api/nextmonitor/pilot';
  const installed = '/api/nextmonitor/installed';
  let features: {nextMonitorInstalledLifecycle:boolean};
  const evidence = (state: string) => ({runtime:'local-pilot', target:'synthetic-a', permitted:true, state});
  let http: HttpTestingController;
  beforeEach(() => {
    features = {nextMonitorInstalledLifecycle:false};
    TestBed.configureTestingModule({imports:[NextMonitorPage], providers:[
      provideRouter([]), provideHttpClient(), provideHttpClientTesting(),
      {provide:AuthSessionService, useValue:{hasPermission:(permission:string) => permission === 'fixture.view'}},
      {provide:I18nService, useValue:{lang:() => 'tr',dir:() => 'ltr'}},
      {provide:ModuleCatalogService, useValue:{loaded:() => true, modules:() => [
        {id:'seen', name:'Seen', permission:'fixture.view', description:'Health detail', route:'/seen'},
        {id:'nextshield', name:'Missing', permission:'fixture.view', description:'Unknown detail', route:'/missing'},
        {id:'private', name:'Private', permission:'fixture.private', route:'/private'},
      ]}},
      {provide:APP_CONFIG, useValue:{features}},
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
    expect(missing.querySelector('#monitor-details-nextshield').hidden).toBe(false);
    expect(missing.textContent).toContain('Unknown detail');
    expect(pilot.dataset.state).toBe('running');
    http.expectNone(control);
    http.expectNone(installed + '/status');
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
  function openOptional() {
    const fixture = TestBed.createComponent(NextMonitorPage);
    http.expectOne(control).flush(evidence('active'));
    http.expectOne('/api/modules').flush({modules:[{id:'nextshield'}]});
    fixture.detectChanges();
    const row = fixture.nativeElement.querySelector('#monitor-details-nextshield').closest('.module-card');
    row.querySelector('.module-summary').click();
    fixture.detectChanges();
    return {fixture,row};
  }

  it('does not show start/stop if the exact installed status request is denied', () => {
    features.nextMonitorInstalledLifecycle = true;
    const {fixture,row} = openOptional();
    const status = http.expectOne(installed + '/status');
    expect(status.request.body).toEqual({module:'nextshield'});
    status.flush({error:'not-authorized'},{status:403,statusText:'Forbidden'});
    fixture.detectChanges();
    expect(row.textContent).toContain('Servis durumu veya yetki doğrulanamadı');
    expect(row.querySelectorAll('.details .actions button').length).toBe(1);
    expect(row.querySelector('.details .actions button').textContent).toContain('Servis durumunu kontrol et');
    http.expectNone(installed + '/prepare');
    http.expectNone(installed + '/apply');
  });

  it('asks for a separate exact confirmation then shows only a verified stopped state', () => {
    features.nextMonitorInstalledLifecycle = true;
    const {fixture,row} = openOptional();
    http.expectOne(installed + '/status').flush({module:'nextshield',state:'active'});
    fixture.detectChanges();
    const [action] = row.querySelectorAll('.details .actions button');
    expect(action.textContent).toContain('Durdur');
    action.click();
    const prepare = http.expectOne(installed + '/prepare');
    expect(prepare.request.body).toEqual({module:'nextshield',action:'stop'});
    const token = 'a'.repeat(43);
    prepare.flush({module:'nextshield', action:'stop', state:'active', confirmation:token, expiresIn:60});
    fixture.detectChanges();
    http.expectNone(installed + '/apply');
    expect(row.textContent).toContain('İşlemi şu modül için onaylayın:');
    expect(row.dataset.state).toBe('running');
    const [confirm] = row.querySelectorAll('.details .notice button');
    confirm.click();
    fixture.detectChanges();
    expect(row.textContent).toContain('Onaylanan işlem uygulanıyor');
    expect(row.dataset.state).toBe('running');
    const apply = http.expectOne(installed + '/apply');
    expect(apply.request.body).toEqual({module:'nextshield',action:'stop',confirmation:token,confirmed:true});
    apply.flush({module:'nextshield',action:'stop',state:'stopped'});
    fixture.detectChanges();
    expect(row.dataset.state).toBe('stopped');
    expect(row.textContent).toContain('İstenen durum doğrulandı');
  });

  it('ignores a confirmation response for a different module', () => {
    features.nextMonitorInstalledLifecycle = true;
    const {fixture,row} = openOptional();
    http.expectOne(installed + '/status').flush({module:'nextshield',state:'stopped'});
    fixture.detectChanges();
    row.querySelector('.details .actions button').click();
    http.expectOne(installed + '/prepare').flush({module:'nextvoice', action:'start', state:'stopped',
      confirmation:'a'.repeat(43), expiresIn:60});
    fixture.detectChanges();
    expect(row.querySelector('.details .notice button')).toBe(null);
    http.expectNone(installed + '/apply');
  });

});

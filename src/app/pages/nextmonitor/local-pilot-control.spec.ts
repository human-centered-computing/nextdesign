import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LocalMonitorPilotControl } from './local-pilot-control';

describe('NextMonitor authenticated fixture control', () => {
  const api = '/api/nextmonitor/pilot';
  let service: LocalMonitorPilotControl;
  let http: HttpTestingController;
  const evidence = (state: string) => ({runtime: 'local-pilot', target: 'synthetic-a', permitted: true, state});
  beforeEach(() => {
    TestBed.configureTestingModule({providers: [LocalMonitorPilotControl, provideHttpClient(), provideHttpClientTesting()]});
    service = TestBed.inject(LocalMonitorPilotControl);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('cannot start or stop without an exact authorized state', () => {
    service.change('start');
    service.refresh();
    http.expectOne({url: api, method: 'GET'}).flush({...evidence('stopped'), permitted: false});
    expect(service.state()).toBeNull();
    service.change('start');
    http.expectNone(api);
  });

  it('sends one explicit action; a denied write clears authority', () => {
    service.refresh();
    http.expectOne({url: api, method: 'GET'}).flush(evidence('active'));
    service.change('stop');
    service.change('stop');
    const request = http.expectOne({url: api, method: 'POST'});
    expect(request.request.body).toEqual({action: 'stop'});
    request.flush({}, {status: 403, statusText: 'Forbidden'});
    expect(service.state()).toBeNull();
  });

  it('shows stopped only after exact verified evidence', () => {
    service.refresh();
    http.expectOne({url: api, method: 'GET'}).flush(evidence('active'));
    service.change('stop');
    http.expectOne({url: api, method: 'POST'}).flush(evidence('stopped'));
    expect(service.state()).toBe('stopped');
  });
});

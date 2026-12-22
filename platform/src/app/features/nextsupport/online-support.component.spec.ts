import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { ApiClient } from '../../core/http/api-client.service';
import { OnlineSupportComponent, supportActions } from './online-support.component';

describe('Online technical support in the tools panel', () => {
  it('asks about the active module, clears old turns when the module changes, and keeps guides out of the panel', async () => {
    const api = {
      get: vi.fn(() => of([{id:'nextvoice',name:'NextVoice',hasGuides:true},{id:'nextnotify',name:'NextNotify',hasGuides:true}])),
      post: vi.fn(() => of({answer:'Yeni geri bildirim ekranını açın ve gönderin.',sources:[]})),
    };
    const queryParamMap = convertToParamMap({module:'nextnotify'});
    TestBed.configureTestingModule({imports:[OnlineSupportComponent],providers:[
      provideRouter([]),
      {provide: ApiClient,useValue:api},
      {provide: ActivatedRoute,useValue:{snapshot:{queryParamMap},queryParamMap:of(queryParamMap)}},
    ]});
    const f = TestBed.createComponent(OnlineSupportComponent);
    f.componentRef.setInput('inlineModule','nextvoice');
    f.detectChanges();
    await f.whenStable();
    expect(f.nativeElement.querySelector('h2').textContent).toBe('NextVoice');
    expect(f.nativeElement.textContent).not.toContain('Kılavuzlara göz at');
    f.componentInstance.question='Geri bildirim nasıl gönderilir?';
    f.componentInstance.ask();
    expect(api.post).toHaveBeenLastCalledWith('nextsupport/online/nextvoice/answer',{question:'Geri bildirim nasıl gönderilir?'});
    f.detectChanges();
    expect(f.nativeElement.textContent).toContain('Yeni geri bildirim butonunu göster');
    f.componentInstance.newChat();
    f.detectChanges();
    expect(f.nativeElement.textContent).not.toContain('Yeni geri bildirim butonunu göster');
    f.componentRef.setInput('inlineModule','nextnotify');
    f.detectChanges();
    await f.whenStable();
    expect(f.componentInstance.turns()).toEqual([]);
    f.componentInstance.question='Okunmamış bildirimler nerede?';
    f.componentInstance.ask();
    expect(api.post).toHaveBeenLastCalledWith('nextsupport/online/nextnotify/answer',{question:'Okunmamış bildirimler nerede?'});
  });
  it('offers only registered controls for the selected module and never uses a model URL', () => {
    const text = 'Yeni geri bildirim ekranını açın. Ardından gönderin. https://example.com';
    expect(supportActions('nextvoice', text).map(a => [a.id,a.route])).toEqual([
      ['nextvoice-new-feedback','/nextvoice'], ['nextvoice-send-feedback','/nextvoice']
    ]);
    expect(supportActions('nextnotify', text)).toEqual([]);
    expect(supportActions('nextvoice', 'Bu sürümde ses kaydı bulunmuyor.')).toEqual([]);
  });
});

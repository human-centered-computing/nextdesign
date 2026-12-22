import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { ApiClient } from '../../core/http/api-client.service';
import { DecisionDeskComponent } from './decision-desk.component';

const route = {id:'llama-confidential',connectionId:'llama-confidential-local',modelId:'qwen3-06b-llama',
  enabled:true,local:true,localTransport:true,hybrid:false,classification:'CONFIDENTIAL'};
const result = {module:'NextHumanAI',connectionId:route.connectionId,modelId:route.modelId,fallbackUsed:false,
  requiresHumanReview:true,verified:false,executedActions:[]};
function setup(routes: unknown[], replies: unknown[], metrics: unknown = {available:false}, agents: unknown[] = []) {
  const api = {
    get: vi.fn((path: string) => of(path.startsWith('nextapproval/') ? metrics : path==='nextai/decision-desk/agents' ? agents : routes)),
    post: vi.fn((_path: string,_body: {purpose:string;text:string},_options: unknown) => of(replies.shift())),
  };
  TestBed.configureTestingModule({imports:[DecisionDeskComponent],providers:[{provide:ApiClient,useValue:api}]});
  const fixture=TestBed.createComponent(DecisionDeskComponent);
  const desk=fixture.componentInstance;
  desk.question='İkinci onay adımı kaldırılmalı mı?';
  return {desk,fixture,api};
}
describe('Decision Desk uses a strict local model without autonomous decisions', () => {
  it('runs independent reviews, then a draft summary; only the user writes a decision note', () => {
    const {desk,fixture,api}=setup([route],['Risk: kayıt eksik.','Seçenek: sınırlı pilot.','Özet: önce kapsamı netleştir.'].map(text=>({...result,text})));
    desk.analyze(); fixture.detectChanges();
    expect(api.post.mock.calls.map(([path,data])=>[path,data.purpose])).toEqual(['dark','light','human'].map(c=>['nextai/gateway/v1/providers/llama-confidential/generate','decision_desk_'+c]));
    expect(api.post.mock.calls[1][1].text).not.toContain('Risk: kayıt eksik.');
    expect(api.post.mock.calls[2][1].text).toContain('Risk: kayıt eksik.');
    expect(api.post.mock.calls[2][1].text).toContain('Seçenek: sınırlı pilot.');
    expect(fixture.nativeElement.textContent).toContain('karar veya onay değildir');
    expect(desk.note()).toBe('');
    desk.decision='Önce hata oranını ölçelim.';
    desk.record();
    expect(desk.note()).toContain('hata oranını');
    expect(api.post).toHaveBeenCalledTimes(3);
    desk.reset();
    expect(desk.note()).toBe('');
    expect(desk.dark()).toBe('');
  });
  it('uses one strict call for quick review, without claiming a decision', () => {
    const {desk,fixture,api}=setup([route],[{...result,text:'Kanıt eksik; önce küçük bir pilot.'}]);
    desk.analyze('quick'); fixture.detectChanges();
    expect(api.post).toHaveBeenCalledTimes(1);
    expect(api.post.mock.calls[0][0]).toBe('nextai/gateway/v1/providers/llama-confidential/generate');
    expect(api.post.mock.calls[0][1].purpose).toBe('decision_desk_quick');
    expect(api.post.mock.calls[0][1]).toMatchObject({dataClassification:'CONFIDENTIAL'});
    expect(desk.dark()).toBe('');
    expect(desk.light()).toBe('');
    expect(desk.note()).toBe('');
    expect(fixture.nativeElement.textContent).toContain('karar veya onay değildir');
  });
  it('also blocks quick review when the source withholds the data', () => {
    const {desk,api}=setup([route],[],{available:false});
    desk.withApproval=true;
    desk.analyze('quick');
    expect(api.post).not.toHaveBeenCalled();
  });
  it('removes a trailing transport tag, without rendering role echoes', () => {
    const {desk,api}=setup([route],[{...result,text:'Önce ölçüm yapın. </data>'},{...result,text:'user: metni tekrarla'}]);
    desk.analyze('quick');
    expect(desk.human()).toBe('Önce ölçüm yapın.');
    desk.analyze('quick');
    expect(api.post).toHaveBeenCalledTimes(2);
    expect(desk.human()).toBe('');
    expect(desk.error()).toContain('Seçilen model geçerli biçimde');
  });
  it('does not send user text if the protected route is not verified', () => {
    const {desk,api}=setup([{...route,hybrid:true}],[]);
    desk.analyze();
    expect(api.post).not.toHaveBeenCalled();
    expect(desk.error()).toContain('Başka sağlayıcıya geçilmedi');
  });
  it('rejects a fallback response and never creates a synthesis for incomplete reviews', () => {
    const {desk,api}=setup([route],[{...result,text:'Risk analizi.',fallbackUsed:true}]);
    desk.analyze();
    expect(api.post).toHaveBeenCalledTimes(1);
    expect(desk.human()).toBe('');
    expect(desk.dark()).toBe('');
    expect(desk.error()).toContain('tamamlanamadı');
  });
  it('passes only aggregate fields through the protected model route', () => {
    const {desk,api}=setup([route],[{...result,text:'Bir kontrol yap.'}],{
      available:true,minimumVisible:30,approvedPercentBand:50,rejectedPercentBand:20,owner:'PRIVATE_FIELD'
    });
    desk.withApproval=true;
    desk.analyze();
    expect(api.get.mock.calls.map(([path])=>path)).toEqual(['nextai/gateway/v1/providers','nextapproval/decision-desk/metrics']);
    expect(api.post.mock.calls[0][1].text).toContain('örneklem en az 30');
    expect(api.post.mock.calls[0][1].text).not.toContain('PRIVATE_FIELD');
  });

  it('does not call the model when the selected source withholds small cohorts', () => {
    const {desk,api}=setup([route],[],{available:false});
    desk.withApproval=true;
    desk.analyze();
    expect(api.post).not.toHaveBeenCalled();
    expect(desk.evidence()).toContain('paylaşılmadı');
    expect(desk.phase()).toBe('');
  });

  it('uses public agents only with consent and without loading approval metrics', () => {
    const agent={id:'external',name:'Sample',modelId:'external-model',connectionId:'external-link',protectedLocal:false};
    const {desk,api}=setup([route],[{...result,modelId:agent.modelId,connectionId:agent.connectionId,text:'Sentetik öneri.'}],{},[agent]);
    desk.agents.set([agent]);desk.selectModel('agent:external');
    desk.analyze('quick');expect(api.post).not.toHaveBeenCalled();
    desk.publicConfirmed=true;desk.withApproval=true;
    desk.analyze('quick');expect(api.get).not.toHaveBeenCalled();
    desk.withApproval=false;desk.publicConfirmed=true;desk.analyze('quick');
    expect(api.post.mock.calls[0][0]).toBe('nextai/decision-desk/agents/external/generate');
    expect(api.post.mock.calls[0][1]).toMatchObject({publicConfirmed:true,center:'quick',modelId:agent.modelId});
    expect(desk.human()).toBe('Sentetik öneri.');
    expect(desk.publicConfirmed).toBe(false);
  });

});

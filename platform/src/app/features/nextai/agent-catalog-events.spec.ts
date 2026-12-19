import { TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { AgentCatalogEvents } from './agent-catalog-events.service';
import { AiChatComponent } from './ai-chat.component';
import { ApiClient } from '../../core/http/api-client.service';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';

describe('NextHumanAI authorized agent refresh',()=>{
 it('refreshes an open picker after a save even if its first request was still pending',()=>{
  const first=new Subject<Record<string,unknown>>();
  const get=vi.fn().mockReturnValueOnce(first).mockReturnValueOnce(of({
   'local-review':{name:'Review',enabled:true,dataClassification:'PUBLIC'}
  }));
  TestBed.configureTestingModule({imports:[AiChatComponent],providers:[
   {provide:ApiClient,useValue:{get}},{provide:AuthService,useValue:{hasPermission:()=>true}},
   {provide:I18nService,useValue:{translate:(key:string)=>key}},
  ]});
  const fixture=TestBed.createComponent(AiChatComponent);
  fixture.componentRef.setInput('compact',true);
  fixture.detectChanges();
  TestBed.inject(AgentCatalogEvents).notifySaved();
  expect(get).toHaveBeenCalledTimes(1);
  first.next({});
  expect(get).toHaveBeenCalledTimes(2);
  expect(get.mock.calls.every(call=>call[0]==='nextai/agents/available')).toBe(true);
  expect(fixture.componentInstance.agentNames().map(agent=>agent.id)).toEqual(['local-review']);
 });
});

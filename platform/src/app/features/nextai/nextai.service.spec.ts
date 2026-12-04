import { TestBed } from '@angular/core/testing';
import { beforeEach,describe,it,expect,vi } from 'vitest';
import { of } from 'rxjs';
import { NextAIService } from './nextai.service';
import { ApiClient } from '../../core/http/api-client.service';
describe('Response assistance gateway contract',()=>{
 const api={get:vi.fn(),post:vi.fn()};
 beforeEach(()=>{vi.clearAllMocks();TestBed.configureTestingModule({providers:[NextAIService,{provide:ApiClient,useValue:api}]});});
 it('returns only enabled local routes',()=>{api.get.mockReturnValue(of([{id:'local',enabled:true,local:true},{id:'cloud',enabled:true,local:false},{id:'disabled',enabled:false,local:true}]));TestBed.inject(NextAIService).providers().subscribe(items=>expect(items.map(p=>p.id)).toEqual(['local']));expect(api.get).toHaveBeenCalledWith('nextai/gateway/v1/providers',expect.anything());});
 it('uses server-resolved routing and forces local-only classification with provenance',()=>{api.post.mockReturnValue(of({text:'Draft',modelId:'qwen',connectionId:'local',requestId:'r',requiresHumanReview:true,verified:false,executedActions:[]}));TestBed.inject(NextAIService).suggest('Synthetic feedback','tr','local-llm').subscribe(result=>expect(result).toEqual({draft:'Draft',model:'qwen',connectionId:'local',requestId:'r',requiresHumanReview:true,verified:false,executedActions:[]}));expect(api.post).toHaveBeenCalledWith('nextai/gateway/v1/providers/local-llm/generate',expect.objectContaining({module:'NextAI',purpose:'response_assistance',dataClassification:'CONFIDENTIAL'}),expect.anything());expect(api.post.mock.calls[0][1].text).toContain('Synthetic feedback');});
});

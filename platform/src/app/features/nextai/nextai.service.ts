import { Injectable,inject } from '@angular/core';
import { HttpContext } from '@angular/common/http';
import { map } from 'rxjs';
import { ApiClient } from '../../core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';
export interface AiProvider{id:string;name:string;enabled:boolean;local:boolean;}
export interface AiDraft{draft:string;model:string;connectionId:string;requestId:string;requiresHumanReview:boolean;verified:boolean;executedActions:unknown[];}
interface GatewayResult{text:string;modelId:string;connectionId:string;requestId:string;requiresHumanReview:boolean;verified:boolean;executedActions:unknown[];}
@Injectable({providedIn:'root'}) export class NextAIService {
 private readonly api=inject(ApiClient);private options(){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};}
 providers(){return this.api.get<AiProvider[]>('nextai/gateway/v1/providers',this.options()).pipe(map(items=>items.filter(p=>p.enabled&&p.local)));}
 designDraft(prompt:string,providerId:string){
  return this.api.post<GatewayResult>('nextai/gateway/v1/providers/'+encodeURIComponent(providerId)+'/generate',{
   module:'NextAI',purpose:'chat',dataClassification:'CONFIDENTIAL',text:prompt,maxOutputTokens:512
  },this.options());
 }
 suggest(text:string,language:string,providerId:string){
  // CONFIDENTIAL forces server-side local-only policy even if an alias is later rebound.
  return this.api.post<GatewayResult>('nextai/gateway/v1/providers/'+encodeURIComponent(providerId)+'/generate',{
   module:'NextAI',purpose:'response_assistance',dataClassification:'CONFIDENTIAL',
   text:'Draft a helpful response to this feedback in language '+language+'. Do not invent commitments, decisions, closure consent or benefit scores. Feedback (JSON):\n'+JSON.stringify(text),maxOutputTokens:2048
  },this.options()).pipe(map(r=>({draft:r.text,model:r.modelId,connectionId:r.connectionId,requestId:r.requestId,requiresHumanReview:r.requiresHumanReview,verified:r.verified,executedActions:r.executedActions})));
 }
}

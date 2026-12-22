import { Injectable,inject } from '@angular/core';
import { HttpContext } from '@angular/common/http';
import { ApiClient } from '@platform/core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '@platform/core/http/api-error.interceptor';

export interface PollTarget{kind:'PERSON'|'GROUP';id:string}
export interface PollAudience extends PollTarget{label:string}
export interface SurveyOption{id:string;label:string}
export interface Survey{id:string;title:string;question:string;options:SurveyOption[];status:'OPEN'|'CLOSED';createdAt:string;closedAt:string|null;canVote:boolean;canClose:boolean;canHandoff:boolean;canPlanPublication:boolean;publicationAt?:string|null;myOptionId:string|null;}
export interface SurveyDraft{title:string;question:string;options:string[];audience:PollTarget[]}
export interface SurveyHandoff{id:string;title:string;question:string;options:Array<SurveyOption&{count:number}>;participantCount:number;responseCount:number;closedAt:string;}
@Injectable({providedIn:'root'})
export class NextVoteSurveyService{
 private readonly api=inject(ApiClient);
 private readonly root='nextvote/polls';
 private options(){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true)};}
 list(){return this.api.get<{items:Survey[]}>(this.root,this.options());}
 search(query:string){return this.api.get<{items:PollAudience[]}>('nextvote/poll-audience',{...this.options(),params:{query}});}
 create(draft:SurveyDraft,key:string){return this.api.post<Survey>(this.root,draft,{...this.options(),headers:{'Idempotency-Key':key}});}
 get(id:string){return this.api.get<Survey>(this.path(id),this.options());}
 vote(id:string,optionId:string){return this.api.post<Survey>(this.path(id)+'/vote',{optionId},this.options());}
 close(id:string){return this.api.post<Survey>(this.path(id)+'/close',{},this.options());}
 publication(id:string,publishAt:string|null){return this.api.put<Survey>(this.path(id)+'/publication-plan',{publishAt},this.options());}
 handoff(id:string){return this.api.get<SurveyHandoff>(this.path(id)+'/handoff',this.options());}
 private path(id:string){return this.root+'/'+encodeURIComponent(id);}
}

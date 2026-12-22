import { Injectable,inject } from '@angular/core';
import { HttpContext } from '@angular/common/http';
import { ApiClient } from '../../core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';
export const PROJECT_STAGES=['REQUEST','ANALYSIS','DESIGN','DEVELOPMENT','TEST','HUMAN_REVIEW','RELEASE'] as const;
export type ProjectStage=typeof PROJECT_STAGES[number];
export type ExecutionMode='UNDECIDED'|'SOFTWARE'|'NON_SOFTWARE';
export interface ProjectDraft{title:string;problem:string;baseline:string;expectedBenefit:string;reason:string;feedbackId?:string;executionMode?:ExecutionMode;ownerLabel?:string|null;}
export const FUNDING_STATES=['NONE','RESEARCHING','PREPARING','SUBMITTED_EXTERNALLY','AWARDED_EXTERNALLY','NOT_AWARDED'] as const;
export type FundingState=typeof FUNDING_STATES[number];
export interface SupportPlanData{currency:'TRY'|'EUR'|'USD'|null;plannedBudget:string|null;fundingProgramme:string|null;fundingCallRef:string|null;fundingDeadline:string|null;fundingState:FundingState;}
export interface SupportPlan extends SupportPlanData{projectId:string;version:number;}
export interface QrProjectFeedback{feedbackId:string;sourceVersion:number;createdAt:string;}
export interface ProjectEvidence{id:string;sourceVersion:number;createdAt:string;}
export interface Project{id:string;title:string;status:string;problem?:string;baseline?:string;expected_benefit?:string;nextVoiceEvidence?:ProjectEvidence[];stage?:ProjectStage;stageVersion?:number;executionMode?:ExecutionMode;executionVersion?:number;ownerLabel?:string|null;creation_reason?:string;}
@Injectable({providedIn:'root'}) export class NextProjectService {
 private readonly api=inject(ApiClient);private options(key?:string){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true),headers:key?{'Idempotency-Key':key}:undefined};}
 list(query='',page=0){return this.api.get<Project[]>('nextproject/projects',{...this.options(),params:{query,page}});}
 detail(id:string){return this.api.get<Project>('nextproject/projects/'+encodeURIComponent(id),this.options());}
 updateExecution(id:string,body:{expectedVersion:number;executionMode:ExecutionMode;ownerLabel:string|null;title?:string;problem?:string;baseline?:string;expectedBenefit?:string}){return this.api.put<Project>('nextproject/projects/'+encodeURIComponent(id)+'/execution',body,this.options());}
 updateStage(id:string,body:{expectedVersion:number;stage:ProjectStage}){return this.api.put<{projectId:string;stage:ProjectStage;stageVersion:number}>('nextproject/projects/'+encodeURIComponent(id)+'/stage',body,this.options());}
 supportPlan(id:string){return this.api.get<SupportPlan>('nextproject/projects/'+encodeURIComponent(id)+'/support-plan',this.options());}
 updateSupport(id:string,body:SupportPlanData&{expectedVersion:number}){return this.api.put<SupportPlan>('nextproject/projects/'+encodeURIComponent(id)+'/support-plan',body,this.options());}
 qrFeedback(id:string,page=0){return this.api.get<QrProjectFeedback[]>('nextproject/projects/'+encodeURIComponent(id)+'/qr-feedback',{...this.options(),params:{page}});}
 linked(id:string){return this.api.get<Project[]>('nextproject/feedback/'+encodeURIComponent(id)+'/projects',this.options());}
 create(draft:ProjectDraft,key:string){return this.api.post<Project>('nextproject/projects',draft,this.options(key));}
 linkEvidence(id:string,feedbackId:string){return this.api.put<ProjectEvidence>('nextproject/projects/'+encodeURIComponent(id)+'/feedback/'+encodeURIComponent(feedbackId)+'/evidence',{},this.options());}
 link(id:string,feedbackId:string,reason:string){return this.api.post<Project>('nextproject/projects/'+encodeURIComponent(id)+'/feedback',{feedbackId,reason},this.options());}
}

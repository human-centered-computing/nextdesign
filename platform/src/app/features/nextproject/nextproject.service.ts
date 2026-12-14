import { Injectable,inject } from '@angular/core';
import { HttpContext } from '@angular/common/http';
import { ApiClient } from '../../core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';
export interface DevelopmentSelection {path:'NEXTDEVELOPER';moduleName:string}
export interface ProjectDraft {title:string;problem:string;baseline:string;expectedBenefit:string;feedbackId?:string;reason:string;development?:DevelopmentSelection}
export interface AnalysisSource {state:"VERIFIED"|"CHANGED"|"RESTRICTED"|"UNAVAILABLE";feedbackId?:string;linkedVersion?:number;currentVersion?:number;reason?:string}
export interface Project{feedbackLinks?:{feedback_id:string}[];development?:DevelopmentSelection;id:string;title:string;status:string;problem?:string;baseline?:string;expected_benefit?:string;}
@Injectable({providedIn:'root'}) export class NextProjectService {
 private readonly api=inject(ApiClient);private options(key?:string){return {context:new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true),headers:key?{'Idempotency-Key':key}:undefined};}
 list(query='',page=0){return this.api.get<Project[]>('nextproject/projects',{...this.options(),params:{query,page}});}
 capabilities(){return this.api.get<unknown>('nextproject/capabilities',this.options());}
 detail(id:string){return this.api.get<Project>('nextproject/projects/'+encodeURIComponent(id),this.options());}
 analysisSource(project:string,source:string){return this.api.get<AnalysisSource>('nextproject/projects/'+encodeURIComponent(project)+'/analysis-sources/'+encodeURIComponent(source),this.options());}
 linked(id:string){return this.api.get<Project[]>('nextproject/feedback/'+encodeURIComponent(id)+'/projects',this.options());}
 create(draft:ProjectDraft,key:string){return this.api.post<Project>('nextproject/projects',draft,this.options(key));}
 link(id:string,feedbackId:string,reason:string){return this.api.post<Project>('nextproject/projects/'+encodeURIComponent(id)+'/feedback',{feedbackId,reason},this.options());}
}

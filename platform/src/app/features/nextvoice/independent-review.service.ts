import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { ApiClient } from '../../core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';

export interface IndependentReview {
  id: string;
  feedbackId: string;
  version: number;
  resolutionVersion: number;
  reason: string;
  requestedAt: string;
}

export interface IndependentReviewQueue {
  items: IndependentReview[];
  page: number;
  size: number;
  hasNext: boolean;
}

@Injectable({providedIn:'root'})
export class IndependentReviewService {
  private readonly api = inject(ApiClient);

  history(id: string) {
    return this.api.get<IndependentReview[]>(this.ownerPath(id), {context:this.context()});
  }

  request(id: string, version: number, reason: string, key: string) {
    return this.api.post<IndependentReview>(this.ownerPath(id), {version,reason},
      {context:this.context(),headers:{'Idempotency-Key':key}});
  }

  queue(page: number) {
    return this.api.get<IndependentReviewQueue>('nextvoice/center/independent-reviews',
      {params:{page,size:20},context:this.context()});
  }

  private ownerPath(id:string) { return 'nextvoice/feedback/'+encodeURIComponent(id)+'/independent-reviews'; }
  private context() { return new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST,true); }
}

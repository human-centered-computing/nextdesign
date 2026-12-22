import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { I18nService } from '../../core/i18n/i18n.service';
import { IndependentReview, IndependentReviewService } from './independent-review.service';
import type { FeedbackDetail } from './nextvoice.service';

@Component({
  selector:'nl-independent-review-request',
  imports:[FormsModule],
  changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <section class="review-panel" aria-labelledby="independent-review-title">
      <h3 id="independent-review-title">{{ text('Bağımsız inceleme','Independent review') }}</h3>
      <p>{{ text('Başvurunuz NextVoiceCenter’daki ayrı inceleme kuyruğuna gider. Mevcut çözüm ve dosya durumu değişmez.',
        'Your request goes to a separate NextVoiceCenter review queue. It does not change the original resolution or case status.') }}</p>
      <button type="button" (click)="open()" [disabled]="isOpen() || busy() || !canRequest()">
        {{ text('Bağımsız inceleme iste','Request independent review') }}
      </button>
      @if (isOpen()) {
        @if (loading()) {
          <p role="status">{{ text('Başvurular yükleniyor…','Loading requests…') }}</p>
        }
        @if (loadFailed()) {
          <p role="alert">{{ text('Başvurular yüklenemedi.','Requests could not be loaded.') }}</p>
          <button type="button" (click)="load()">{{ text('Tekrar dene','Try again') }}</button>
        }
        @if (pendingReview(); as review) {
          <p role="status">{{ text('Bağımsız inceleme bekliyor','Pending independent review') }} · <time [attr.datetime]="review.requestedAt">{{ formatDate(review.requestedAt) }}</time></p>
          <p class="reason">{{ review.reason }}</p>
        } @else if (ready() && canRequest()) {
          <form (ngSubmit)="submit()">
            <label for="independent-review-reason">{{ text('İnceleme gerekçesi','Reason for review') }}</label>
            <textarea id="independent-review-reason" name="reason" [ngModel]="reason()" (ngModelChange)="reason.set($event)"
              required minlength="10" maxlength="5000" rows="4" [disabled]="busy()"></textarea>
            <button type="submit" [disabled]="busy() || reason().trim().length < 10 || reason().length > 5000">
              {{ busy() ? text('Gönderiliyor…','Submitting…') : text('İnceleme başvurusunu gönder','Submit review request') }}
            </button>
          </form>
        }
        @if (submitError() === 'conflict') {
          <p role="alert">{{ text('Dosya değişmiş olabilir veya bu çözüm için başvuru zaten var. Başvuruları kontrol edin; gerekirse dosyayı yenileyin.',
            'The case may have changed or this resolution may already have a request. Check requests and refresh the case if needed.') }}</p>
          <button type="button" (click)="load()" [disabled]="loading() || busy()">{{ text('Başvuruları yenile','Refresh requests') }}</button>
        } @else if (submitError() === 'general') {
          <p role="alert">{{ text('Başvuru gönderilemedi. Yazdığınız gerekçe korunuyor.','The request could not be submitted. Your text has been kept.') }}</p>
        }
      }
    </section>
  `,
  styles:[`
    :host{display:block}.review-panel{margin-block:1rem;padding:1rem;border:1px solid currentColor;border-radius:.5rem}
    form{display:grid;gap:.5rem;margin-block:1rem}textarea{font:inherit;width:100%;min-width:0;box-sizing:border-box}
    button{justify-self:start}.reason{white-space:pre-wrap;overflow-wrap:anywhere}
  `],
})
export class IndependentReviewRequestComponent {
  private readonly api=inject(IndependentReviewService);
  private readonly i18n=inject(I18nService);
  private readonly destroy=inject(DestroyRef);
  readonly record=input.required<FeedbackDetail>();
  readonly isOpen=signal(false);
  readonly reason=signal('');
  readonly busy=signal(false);
  readonly loading=signal(false);
  readonly ready=signal(false);
  readonly loadFailed=signal(false);
  readonly submitError=signal<'conflict'|'general'|null>(null);
  private readonly history=signal<IndependentReview[]>([]);
  private fingerprint='';
  private key='';
  private readonly resolution=computed(()=>{
    const changes=this.record().events ?? [];
    return changes.filter(event=>event.operation==='RESOLVED' && (!event.origin || event.origin==='CENTER'))
      .reduce<number|null>((latest,event)=>latest===null?event.caseVersion:Math.max(latest,event.caseVersion),null);
  });
  readonly canRequest=computed(()=>this.record().status==='RESOLVED' && this.resolution()!==null &&
    typeof this.record().caseVersion==='number');
  readonly pendingReview=computed(()=>this.history().find(review=>review.resolutionVersion===this.resolution()));

  text(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
  formatDate(date:string){return new Intl.DateTimeFormat(this.i18n.locale(),{dateStyle:'medium',timeStyle:'short'}).format(new Date(date));}

  open(){
    if(!this.canRequest() || this.isOpen())return;
    this.isOpen.set(true);
    this.load();
  }

  load(){
    if(this.loading() || this.busy())return;
    this.ready.set(false);
    this.loading.set(true);
    this.loadFailed.set(false);
    this.api.history(this.record().id).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.loading.set(false))).subscribe({
      next: history=>{this.history.set(history);this.ready.set(true);this.submitError.set(null);},
      error: ()=>this.loadFailed.set(true),
    });
  }

  submit(){
    if(!this.canRequest() || !this.ready() || this.busy() || this.pendingReview())return;
    const original=this.reason(), reason=original.trim();
    const {id,caseVersion}=this.record();
    if(reason.length<10 || original.length>5000 || caseVersion===undefined)return;
    const fingerprint=JSON.stringify([id,caseVersion,reason]);
    if(fingerprint!==this.fingerprint){this.fingerprint=fingerprint;this.key=crypto.randomUUID();}
    this.submitError.set(null);
    this.busy.set(true);
    this.api.request(id,caseVersion,reason,this.key).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.busy.set(false))).subscribe({
      next: review=>{this.history.update(old=>[review,...old.filter(item=>item.id!==review.id)]);this.reason.set('');},
      error: error=>this.submitError.set(error instanceof HttpErrorResponse && error.status===409?'conflict':'general'),
    });
  }
}

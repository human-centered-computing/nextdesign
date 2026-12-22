import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { APP_CONFIG } from '../../core/config/app-config';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { IndependentReviewQueue, IndependentReviewService } from '../nextvoice/independent-review.service';

@Component({
  selector:'nl-independent-review-queue',
  changeDetection:ChangeDetectionStrategy.OnPush,
  template:`
    <section aria-labelledby="center-independent-review-title">
      <h1 id="center-independent-review-title">{{ text('Bağımsız İnceleme Kuyruğu','Independent Review Queue') }}</h1>
      @if (!authorized() || forbidden()) {
        <p role="alert">{{ text('Bu kuyruk için bağımsız inceleme yetkisi ve kurum erişimi gerekir.',
          'This queue requires independent review permission and institutional access.') }}</p>
      } @else {
        <p>{{ text('Bu ekranda yalnız bekleyen başvurular listelenir. Atama veya karar verilemez.',
          'This screen only lists pending requests. It does not assign a reviewer or make a decision.') }}</p>
        <button type="button" (click)="load(page())" [disabled]="loading()">{{ text('Yenile','Refresh') }}</button>
        @if (loading()) {
          <p role="status">{{ text('Kuyruk yükleniyor…','Loading queue…') }}</p>
        } @else if (failed()) {
          <p role="alert">{{ text('İnceleme kuyruğu yüklenemedi.','The independent review queue could not be loaded.') }}</p>
        } @else if (result(); as data) {
          @for (review of data.items; track review.id) {
            <article>
              <strong>{{ text('İnceleme bekliyor','Pending review') }}</strong>
              <p>{{ text('Dosya kimliği','Case ID') }}: {{ review.feedbackId }}</p>
              <p>{{ text('Çözüm sürümü','Resolution version') }}: {{ review.resolutionVersion }}</p>
              <time [attr.datetime]="review.requestedAt">{{ formatDate(review.requestedAt) }}</time>
              <p class="reason">{{ review.reason }}</p>
            </article>
          } @empty {
            <p>{{ text('Görüntüleyebileceğiniz bekleyen başvuru yok.','There are no pending requests you can view.') }}</p>
          }
          @if (data.page > 0 || data.hasNext) {
            <nav [attr.aria-label]="text('Kuyruk sayfaları','Queue pages')">
              <button type="button" [disabled]="data.page === 0" (click)="load(data.page-1)">{{ text('Önceki','Previous') }}</button>
              <button type="button" [disabled]="!data.hasNext" (click)="load(data.page+1)">{{ text('Sonraki','Next') }}</button>
            </nav>
          }
        }
      }
    </section>
  `,
  styles:[`
    :host{display:block} article{margin-block:1rem;padding:1rem;border:1px solid currentColor;border-radius:.5rem}
    .reason{white-space:pre-wrap;overflow-wrap:anywhere} nav{display:flex;gap:.5rem}
  `],
})
export class IndependentReviewQueueComponent implements OnInit {
  private readonly api=inject(IndependentReviewService);
  private readonly auth=inject(AuthService);
  private readonly i18n=inject(I18nService);
  private readonly destroy=inject(DestroyRef);
  private readonly enabled=inject(APP_CONFIG).features.nextVoiceIndependentReviewPilot === true;
  readonly authorized=computed(()=>this.enabled && this.auth.hasPermission('nextvoice.center.view') &&
    this.auth.hasPermission('nextvoice.center.independent-review'));
  readonly loading=signal(false);
  readonly failed=signal(false);
  readonly forbidden=signal(false);
  readonly page=signal(0);
  readonly result=signal<IndependentReviewQueue|null>(null);

  ngOnInit(){this.load(0);}
  text(tr:string,en:string){return this.i18n.language()==='tr'?tr:en;}
  formatDate(date:string){return new Intl.DateTimeFormat(this.i18n.locale(),{dateStyle:'medium',timeStyle:'short'}).format(new Date(date));}

  load(page:number){
    if(!this.authorized() || this.loading() || page<0)return;
    this.result.set(null);
    this.page.set(page);
    this.failed.set(false);
    this.forbidden.set(false);
    this.loading.set(true);
    this.api.queue(page).pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.loading.set(false))).subscribe({
      next: result=>{if(this.authorized())this.result.set(result);},
      error: error=>{
        if(error instanceof HttpErrorResponse && error.status===403)this.forbidden.set(true);
        else this.failed.set(true);
      },
    });
  }
}

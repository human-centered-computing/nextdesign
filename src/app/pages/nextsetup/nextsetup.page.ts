import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';

const COPY = {
  en: {
    summary: 'Review the services reported by this NextLife installation before planning changes.',
    active: 'Services reported as running',
    empty: 'No running services were reported.',
    unknown: 'Service status could not be verified. This does not mean the services are stopped.',
    refresh: 'Refresh status',
    refreshing: 'Checking status…',
    checked: 'Registry check (UTC):',
    guide: 'Open the institutional installation guide',
    unavailable: 'This page cannot install or update Docker services. Use the authorized installer on the Docker host.'
  },
  tr: {
    summary: 'Değişiklik planlamadan önce bu NextLife kurulumunun bildirdiği servisleri kontrol edin.',
    active: 'Çalıştığı bildirilen servisler',
    empty: 'Çalışan servis bildirilmedi.',
    unknown: 'Servis durumu doğrulanamadı. Bu, servislerin durduğu anlamına gelmez.',
    refresh: 'Durumu yenile',
    refreshing: 'Durum kontrol ediliyor…',
    checked: 'Son servis kontrolü (UTC):',
    guide: 'Kurum kurulum kılavuzunu aç',
    unavailable: 'Bu ekran Docker servisi kurmaz veya güncellemez. Docker’ın çalıştığı bilgisayarda yetkili kurucuyu kullanın.'
  }
} as const;

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="nd-application">
      <h1>NextSetup</h1>
      <p>{{ copy().summary }}</p>
      <div class="nd-card">
        <h2>{{ copy().active }}</h2>
        <button type="button" (click)="refresh()" [disabled]="refreshing()">
          {{ refreshing() ? copy().refreshing : copy().refresh }}
        </button>
        <div role="status" [attr.aria-busy]="refreshing()">
          @if (portal.healthSnapshot(); as snapshot) {
            <p>{{ copy().checked }} <time [attr.datetime]="snapshot.checkedAt">{{ snapshot.checkedAt }}</time></p>
            @if (activeIds().length) {
              <ul>@for (id of activeIds(); track id) { <li>{{ id }}</li> }</ul>
            } @else {
              <p>{{ copy().empty }}</p>
            }
          } @else {
            <p>{{ copy().unknown }}</p>
          }
        </div>
      </div>
      <div class="nd-card">
        <p>{{ copy().unavailable }}</p>
        <a href="https://github.com/human-centered-computing/NextSetup/blob/main/docs/installer/institution-ghcr.tr.md"
          target="_blank" rel="noopener noreferrer">{{ copy().guide }}</a>
      </div>
    </section>
  `
})
export class NextSetupPageComponent {
  private readonly i18n = inject(I18nService);
  readonly portal = inject(NextLifePortalApiService);
  readonly copy = computed(() => this.i18n.lang() === 'tr' ? COPY.tr : COPY.en);
  readonly activeIds = computed(() => [...(this.portal.healthSnapshot()?.ids ?? [])].sort());
  readonly refreshing = signal(false);

  async refresh(): Promise<void> {
    if (this.refreshing()) return;
    this.refreshing.set(true);
    try {
      await this.portal.refreshLiveModuleRegistry();
    } finally {
      this.refreshing.set(false);
    }
  }
}

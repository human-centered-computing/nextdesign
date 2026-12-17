import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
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
    shield: 'NextShield management',
    operations: 'Manage the local preview',
    prepare: 'Open NextSetup-GitHub.command in your development folder. Use the private URL shown in Terminal.',
    privateUrl: 'Private NextSetup URL',
    open: 'Open local installer',
    invalid: 'Use the complete local address from Terminal. Do not use a website link.',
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
    shield: 'NextShield yönetimi',
    operations: 'Yerel kurulumu yönet',
    prepare: 'Geliştirme klasöründeki NextSetup-GitHub.command dosyasını açın ve Terminal’in gösterdiği özel adresi kullanın.',
    privateUrl: 'Özel NextSetup adresi',
    open: 'Yerel kurucuyu aç',
    invalid: 'Terminal’deki yerel adresin tamamını kullanın. Bir internet sitesi adresi girmeyin.',
    unavailable: 'Bu ekran Docker servisi kurmaz veya güncellemez. Docker’ın çalıştığı bilgisayarda yetkili kurucuyu kullanın.'
  }
} as const;

export function localSetupHandoff(value: string): URL | null {
  // Exact loopback origin and pairing fragment only. Never navigate to a
  // caller-supplied website, path, query, credentials, or arbitrary scheme.
  if (!/^http:\/\/127\.0\.0\.1:[1-9][0-9]{3,4}\/#[-_A-Za-z0-9]{43}$/.test(value)) return null;
  try { return new URL(value); } catch { return null; }
}

@Component({
  standalone: true,
  imports: [RouterLink],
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
      @if (isLocal) {
        <div class="nd-card">
          <h2>{{ copy().operations }}</h2>
          <p>{{ copy().prepare }}</p>
          <form (submit)="openPreview($event, pairing)">
            <label for="nextsetup-pairing">{{ copy().privateUrl }}</label>
            <input #pairing id="nextsetup-pairing" type="password" autocomplete="off" spellcheck="false" required>
            <button type="submit">{{ copy().open }}</button>
            @if (invalidPreview()) { <p role="alert">{{ copy().invalid }}</p> }
          </form>
        </div>
      }
      <div class="nd-card">
        @if (showShieldManagement && auth.hasPermission('nextlife.admin')) { <p><a routerLink="/nextshield/manage">{{ copy().shield }}</a></p> }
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
  readonly auth = inject(AuthSessionService);
  readonly copy = computed(() => this.i18n.lang() === 'tr' ? COPY.tr : COPY.en);
  readonly activeIds = computed(() => [...(this.portal.healthSnapshot()?.ids ?? [])].sort());
  readonly refreshing = signal(false);
  readonly invalidPreview = signal(false);
  readonly showShieldManagement = window.location.hostname === 'nextlife.localhost';
  readonly isLocal = ['nextlife.localhost', 'localhost', '127.0.0.1'].includes(window.location.hostname);

  openPreview(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    const url = this.isLocal ? localSetupHandoff(input.value.trim()) : null;
    input.value = '';
    this.invalidPreview.set(!url);
    if (url) window.open(url.href, '_blank', 'noopener,noreferrer');
  }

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

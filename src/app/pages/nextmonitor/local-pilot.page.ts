import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LOCAL_PILOT_TOTALS, LocalPilotId, NextLifePortalApiService } from '../../nextdesign/services/nextlife-portal-api.service';

@Component({
  standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="nd-card" lang="tr">
      @if (id(); as module) {
        <p>NextMonitor · Yerel pilot</p>
        <h1>{{ module === 'nexthuman' ? 'NextHuman' : 'NextLedger' }}</h1>
        <p>{{ module === 'nexthuman' ? 'Model bağlantısı olmadan çalışan yerel test API’si.' : 'Kurumsal defterden ayrı, sentetik dört düğümlü yerel ağ.' }}</p>
        <p aria-live="polite">@if (ready() !== undefined) { <strong>{{ ready() }} / {{ totals[module] }}</strong> {{ module === 'nextledger' ? 'düğüm' : 'servis' }} sağlık kontrolüne yanıt veriyor. }
          @else { Henüz güncel sağlık bilgisi yok. }</p>
        <p>Bu ekran salt okunur. Kurum verisini açmaz, işlem yetkisi vermez ve veri yazmaz.</p>
        <a [routerLink]="['/nextdesign/modul-tasarimlari', module]">Modül tasarımına dön →</a>
      } @else {
        <h1>Yerel pilot bulunamadı</h1>
        <a routerLink="/home">Çalışma alanına dön</a>
      }
    </section>
  `,
})
export class LocalPilotPage {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, {initialValue: this.route.snapshot.paramMap});
  private readonly portal = inject(NextLifePortalApiService);
  readonly totals = LOCAL_PILOT_TOTALS;
  readonly id = computed<LocalPilotId | null>(() => {
    const id = this.params().get('pilotId');
    return id === 'nexthuman' || id === 'nextledger' ? id : null;
  });
  readonly ready = computed(() => {
    const id = this.id();
    return id ? this.portal.healthSnapshot()?.pilots?.[id] : undefined;
  });
}

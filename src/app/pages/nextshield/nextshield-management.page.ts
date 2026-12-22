import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NextShieldSyntheticComponent } from './nextshield-synthetic.component';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { WorkspaceDetailService } from '../../nextdesign/services/workspace-detail.service';

const en = {
  title: 'NextShield',
  warning: 'Use the synthetic test below; protected-data processing is not enabled here.',
  note: 'The same local test API is available in NextAPI.',
  back: 'Back to NextSetup',
  api: 'Open API documentation and tests'
};
const tr = {
  title: 'NextShield',
  warning: 'Aşağıdaki sentetik testi kullanın. Korunan gerçek verilerin işlenmesi bu ekranda açık değildir.',
  note: 'Aynı yerel test API’sine NextAPI üzerinden de ulaşabilirsiniz.',
  back: 'NextSetup’a dön',
  api: 'API belgelerini ve test ekranını aç'
};

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, NextShieldSyntheticComponent],
  template: `<section class="nd-card">
    <h1>{{ copy().title }}</h1>
    <p role="status">{{ copy().warning }}</p>
    <p [hidden]="!detail.detailed()">{{ copy().note }}</p>
    @if (local) {
      <nd-nextshield-synthetic />
      <p><a routerLink="/nextapi/nextshield">{{ copy().api }}</a></p>
    }
    <a routerLink="/nextsetup">{{ copy().back }}</a>
  </section>`
})
export class NextShieldManagementPage {
  private readonly i18n = inject(I18nService);
  readonly detail = inject(WorkspaceDetailService);
  readonly local = window.location.hostname === 'nextlife.localhost';
  readonly copy = computed(() => this.i18n.lang() === 'tr' ? tr : en);
}

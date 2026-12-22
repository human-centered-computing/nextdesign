import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@platform/core/i18n/i18n.service';
import { NextGithubHealthService } from './nextgithub-health.service';

@Component({
  selector: 'nd-github-integration-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="nd-card integration" aria-labelledby="github-integration-title">
      <header>
        <p class="eyebrow">NEXTSETUP · {{ tr() ? 'ENTEGRASYONLAR' : 'INTEGRATIONS' }}</p>
        <h1 id="github-integration-title">{{ tr() ? 'GitHub Ayarları' : 'GitHub Settings' }}</h1>
        <p>{{ tr() ? 'NextLife modülleri için tek GitHub bağlantısı.' : 'One GitHub connection for NextLife modules.' }}</p>
      </header>
      <div class="state">
        @if (health.active()) {
          <strong>{{ tr() ? 'Etkin ve sağlıklı' : 'Active and healthy' }}</strong>
        } @else {
          <strong>{{ tr() ? 'Etkinliği doğrulanmadı' : 'Activation not verified' }}</strong>
          <p>{{ tr() ? 'NextGithub, yetkili GitHub App bağlantısı doğrulanmadan etkin görünmez.' :
            'NextGithub does not appear active until an authorized GitHub App connection is verified.' }}</p>
        }
      </div>
      <ol>
        <li>
          <strong>{{ tr() ? 'Ayarla' : 'Configure' }}</strong>
          <p>{{ tr() ? 'Kurumun GitHub uygulamasını ve kullanılacak modül depolarını belirle.' :
            'Select the organization’s GitHub App and the module repositories it may access.' }}</p>
        </li>
        <li>
          <strong>{{ tr() ? 'Doğrula' : 'Verify' }}</strong>
          <p>{{ tr() ? 'Uygulama ve kullanıcı yetkilerini yazma yapmadan kontrol et.' :
            'Check the app and user permissions without writing anything.' }}</p>
        </li>
        <li>
          <strong>{{ tr() ? 'Etkinleştir' : 'Activate' }}</strong>
          <p>{{ tr() ? 'Yalnız doğrulanan depolar açılır. Her kişi kendi GitHub hesabını yetkilendirir.' :
            'Only verified repositories are enabled. Each person authorizes their own GitHub account.' }}</p>
        </li>
      </ol>
      <p>{{ tr() ? 'İlk kullanım: NextLog teknik özetini gör ve ilgili modüle issue olarak gönder. Kurulum tamamlanana kadar NextLog’dan özeti kopyalayıp GitHub’da elle paylaşabilirsin.' :
        'First use: review a NextLog diagnostic and submit it as an issue to its module. Until the integration is configured, copy the summary from NextLog and share it manually on GitHub.' }}</p>
      <a routerLink="/nextsetup">{{ tr() ? 'NextSetup genel bakış' : 'NextSetup overview' }}</a>
    </section>
  `,
  styles: [`
    :host{display:block}.integration{max-inline-size:62rem;margin-inline:auto;display:grid;gap:1rem}
    .integration h1,.integration p{margin:.25rem 0}
    .eyebrow{font-size:.75rem;font-weight:750;letter-spacing:.08em}
    .state{border:1px solid var(--nd-border,#b8c9c5);border-inline-start:4px solid #a96108;border-radius:.65rem;padding:.8rem 1rem;background:color-mix(in srgb,#a96108 9%,var(--nd-surface,Canvas))}
    ol{display:grid;gap:.65rem;margin:0;padding-inline-start:1.5rem}
    ol p{color:var(--nd-text,CanvasText)}
  `],
})
export class GitHubIntegrationPage {
  private readonly i18n = inject(I18nService);
  protected readonly health = inject(NextGithubHealthService);
  constructor() { void this.health.refresh(); }
  protected readonly tr = computed(() => this.i18n.language() === 'tr');
}

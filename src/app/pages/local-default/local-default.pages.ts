import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService as PlatformI18nService } from '@platform/core/i18n/i18n.service';
import { LOCAL_TEST_SUPPORT } from './local-test-support';

const copy = {
  en: { lead: 'Local profile with no institution or sample modules.', ready: 'Signed in through the local NextID.', signIn: 'Sign in with NextID', signOut: 'Sign out' },
  tr: { lead: 'Kurum ayarı ve örnek modül içermeyen yerel profil.', ready: 'Yerel NextID ile oturum açıldı.', signIn: 'NextID ile giriş yap', signOut: 'Çıkış yap' },
  de: { lead: 'Lokales Profil ohne Institution oder Beispielmodule.', ready: 'Über das lokale NextID angemeldet.', signIn: 'Mit NextID anmelden', signOut: 'Abmelden' },
  ar: { lead: 'ملف محلي بلا مؤسسة أو وحدات نموذجية.', ready: 'تم تسجيل الدخول عبر NextID المحلي.', signIn: 'تسجيل الدخول عبر NextID', signOut: 'تسجيل الخروج' },
} as const;

const testLead = {
  en: 'Synthetic module check. Only modules authorized for this test account are shown.',
  tr: 'Kurgusal modül testi. Yalnızca bu test hesabının yetkili olduğu modüller gösterilir.',
  de: 'Synthetischer Modultest. Es werden nur für dieses Testkonto freigegebene Module angezeigt.',
  ar: 'اختبار اصطناعي للوحدات. تُعرض فقط الوحدات المصرح بها لحساب الاختبار.',
} as const;

const styles = `
  :host{display:block;color:var(--nl-text,#192638)}
  .default-wrap{max-width:56rem;margin:clamp(1rem,6vw,5rem) auto;padding:0 1.25rem}
  .default-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75rem;margin-block-end:1.5rem}
  .default-links{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem}
  .default-card{padding:clamp(1rem,4vw,2.5rem)}
  .default-title{margin-block:0 .5rem}
`;

@Component({
  selector: 'nd-local-default-landing', standalone: true, imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager, styles: [styles],
  template: `<main class="default-wrap"><section class="nd-card default-card">
    <h1 class="default-title">{{ testSupport ? 'NextLife Test' : 'NextLife Default' }}</h1><p>{{ testSupport ? fixtureText() : text().lead }}</p>
    <a routerLink="/home" class="nd-btn nd-btn--primary">{{ text().signIn }}</a>
  </section></main>`
})
export class LocalDefaultLanding {
  private readonly i18n = inject(PlatformI18nService);
  readonly testSupport = inject(LOCAL_TEST_SUPPORT);
  readonly text = computed(() => copy[this.i18n.language()] ?? copy.en);
  readonly fixtureText = computed(() => testLead[this.i18n.language()] ?? testLead.en);
}

@Component({
  selector: 'nd-local-default-shell', standalone: true, imports: [RouterLink, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.Eager, styles: [styles],
  template: `<div class="default-wrap">
    <header class="default-bar">
      <a routerLink="/home"><strong>{{ testSupport ? 'NextLife Test' : 'NextLife Default' }}</strong></a>
      <nav class="default-links" [attr.aria-label]="testSupport ? 'NextLife Test' : 'NextLife Default'">
        @if (auth.isAuthenticated() && auth.hasPermission('nextid.view')) { <a routerLink="/nextid">NextID</a> }
        @if (testSupport && auth.isAuthenticated() && auth.hasPermission('nextsupport.view')) {
          <a routerLink="/nextsupport">NextSupport</a>
        }
        @if (auth.isAuthenticated()) {
          <span>{{ auth.user()?.displayName }}</span>
          <button class="nd-btn nd-btn--secondary" type="button" (click)="signOut()">{{ text().signOut }}</button>
        }
      </nav>
    </header>
    <main><router-outlet /></main>
  </div>`
})
export class LocalDefaultShell {
  readonly auth = inject(AuthService);
  private readonly i18n = inject(PlatformI18nService);
  readonly testSupport = inject(LOCAL_TEST_SUPPORT);
  readonly text = computed(() => copy[this.i18n.language()] ?? copy.en);
  readonly fixtureText = computed(() => testLead[this.i18n.language()] ?? testLead.en);

  signOut(): void { void this.auth.logout(); }
}

@Component({
  selector: 'nd-local-default-home', standalone: true, imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager, styles: [styles],
  template: `<section class="nd-card default-card">
    <h1 class="default-title">{{ testSupport ? 'NextLife Test' : 'NextLife Default' }}</h1><p>{{ text().ready }}</p><p>{{ testSupport ? fixtureText() : text().lead }}</p>
    @if (auth.isAuthenticated() && auth.hasPermission('nextid.view')) {
      <a routerLink="/nextid" class="nd-btn nd-btn--primary">NextID</a>
    }
    @if (testSupport && auth.isAuthenticated() && auth.hasPermission('nextsupport.view')) {
      <article class="nd-card default-card"><h2>NextSupport</h2>
        <a routerLink="/nextsupport" class="nd-btn nd-btn--secondary">NextSupport</a>
      </article>
    }
  </section>`
})
export class LocalDefaultHome {
  readonly auth = inject(AuthService);
  private readonly i18n = inject(PlatformI18nService);
  readonly testSupport = inject(LOCAL_TEST_SUPPORT);
  readonly text = computed(() => copy[this.i18n.language()] ?? copy.en);
  readonly fixtureText = computed(() => testLead[this.i18n.language()] ?? testLead.en);
}

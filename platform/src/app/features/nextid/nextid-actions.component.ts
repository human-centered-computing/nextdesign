import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { APP_CONFIG, nextIdAccountUrl } from '../../core/config/app-config';
import { I18nService } from '../../core/i18n/i18n.service';
import { IDENTITY_TEXT } from './nextid.translations';

@Component({
  selector: 'nl-nextid-actions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: '<div class="nextid-actions">'
    + '@if (canOpenAccount()) {<a class="nd-btn nd-btn--soft" [href]="accountUrl" target="_blank" rel="noopener noreferrer">{{ label("account") }}</a>}'
    + '@else {<span class="unavailable">{{ label("account") }} · {{ label("accountUnavailable") }}</span>}'
    + '@if (canOpenManagement()) {'
    + '<a class="nd-btn nd-btn--soft" [href]="adminUrl" target="_blank" rel="noopener noreferrer">{{ label("admin") }}</a>'
    + '}</div>',
  styles: ['.nextid-actions{display:flex;gap:.75rem;flex-wrap:wrap}a{display:inline-flex;padding:.65rem .9rem;border:1px solid var(--nl-border,#dce0e6);border-radius:.5rem;text-decoration:none;color:inherit}.unavailable{padding:.65rem .9rem;color:var(--nl-muted,#657080)}a:focus-visible{outline:2px solid currentColor;outline-offset:3px}']
})
export class NextIdActionsComponent {
  readonly showManagement = input(true);
  readonly auth = inject(AuthService);
  private readonly config = inject(APP_CONFIG);
  private readonly i18n = inject(I18nService);
  readonly accountUrl = nextIdAccountUrl(this.config.auth.url, this.config.auth.realm);
  private readonly identityUrl = new URL(this.config.auth.url, document.baseURI);
  readonly localPreview = this.config.auth.realm === 'nextlife'
    && this.identityUrl.protocol === 'http:'
    && this.identityUrl.hostname === 'nextlife.localhost'
    && this.identityUrl.pathname.replace(/\/+$/, '') === '/id';
  private readonly realmAdminUrl = this.config.auth.url.replace(/\/+$/, '')
    + '/admin/' + encodeURIComponent(this.config.auth.realm) + '/console/';
  readonly adminUrl = this.localPreview
    ? this.realmAdminUrl
    : this.config.serviceLinks?.['nextidAdmin'] ?? this.realmAdminUrl;
  canOpenManagement() {
    return this.showManagement() && this.auth.hasPermission('nextlife.admin')
      && (!this.localPreview || this.auth.user()?.username === 'superadmin');
  }
  canOpenAccount() {
    return !this.localPreview || Boolean(this.auth.user()?.roles?.some(
      role => role === 'account.view-profile' || role === 'account.manage-account'
    ));
  }
  label(key: 'account' | 'admin' | 'accountUnavailable') {
    return IDENTITY_TEXT[this.i18n.legacyLanguage()][key];
  }
}

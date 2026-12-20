import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { APP_CONFIG, nextIdAccountUrl } from '../../core/config/app-config';
import { I18nService } from '../../core/i18n/i18n.service';
import { IDENTITY_TEXT } from './nextid.translations';

@Component({
  selector: 'nl-nextid-actions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: '<div class="nextid-actions">'
    + '<a class="nd-btn nd-btn--soft" [href]="accountUrl" target="_blank" rel="noopener noreferrer">{{ label("account") }}</a>'
    + '@if (auth.hasPermission("nextlife.admin")) {'
    + '@if (localPreview) {<a class="nd-btn nd-btn--soft" href="/nextid/yonetim">{{ label("admin") }}</a>}'
    + '@else {<a class="nd-btn nd-btn--soft" [href]="adminUrl" target="_blank" rel="noopener noreferrer">{{ label("admin") }}</a>}'
    + '}</div>',
  styles: ['.nextid-actions{display:flex;gap:.75rem;flex-wrap:wrap}a{display:inline-flex;padding:.65rem .9rem;border:1px solid var(--nl-border,#dce0e6);border-radius:.5rem;text-decoration:none;color:inherit}a:focus-visible{outline:2px solid currentColor;outline-offset:3px}']
})
export class NextIdActionsComponent {
  readonly auth = inject(AuthService);
  private readonly config = inject(APP_CONFIG);
  private readonly i18n = inject(I18nService);
  readonly accountUrl = nextIdAccountUrl(this.config.auth.url, this.config.auth.realm);
  readonly localPreview = this.config.auth.realm === 'nextlife' &&
    new URL(this.config.auth.url, document.baseURI).origin === 'http://nextlife.localhost';
  readonly adminUrl = this.config.serviceLinks?.['nextidAdmin']
    ?? this.config.auth.url.replace(/\/+$/, '') + '/admin/' + encodeURIComponent(this.config.auth.realm) + '/console/';
  label(key: 'account' | 'admin') {
    return IDENTITY_TEXT[this.i18n.legacyLanguage()][key];
  }
}

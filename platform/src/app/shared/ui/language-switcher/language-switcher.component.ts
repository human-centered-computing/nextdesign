import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { I18nService } from '../../../core/i18n/i18n.service';
import { TranslatePipe } from '../../../core/i18n/translate.pipe';

@Component({
  selector: 'nl-language-switcher',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <label class="language-switcher">
      <span aria-hidden="true">🌐</span>
      <select #languageMenu [attr.aria-label]="'common.language' | translate"
        [value]="i18n.language()" (change)="select(languageMenu.value)">
        @for (language of i18n.languages; track language.code) {
          <option [value]="language.code" [selected]="language.code === i18n.language()"
            [attr.lang]="language.code" dir="auto">{{ language.label }}</option>
        }
      </select>
    </label>
  `
})
export class LanguageSwitcherComponent {
  readonly i18n = inject(I18nService);

  select(code: string): void {
    const choice = this.i18n.languages.find(language => language.code === code);
    if (choice) this.i18n.setLanguage(choice.code);
  }
}


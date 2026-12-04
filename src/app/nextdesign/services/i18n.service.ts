import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { I18nService as PlatformI18nService } from '@platform/core/i18n/i18n.service';

export type NdLang = 'tr' | 'en' | 'de' | 'ar';

export interface LanguageOption {
  code: NdLang;
  shortLabel: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

const LANG_STORAGE_KEY = 'nd_lang_v1';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly http = inject(HttpClient);
  private readonly platform = inject(PlatformI18nService);

  readonly languages: LanguageOption[] = [
    { code: 'tr', shortLabel: 'TR', nativeName: 'Türkçe', dir: 'ltr' },
    { code: 'en', shortLabel: 'EN', nativeName: 'English', dir: 'ltr' },
    { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', dir: 'ltr' },
    { code: 'ar', shortLabel: 'AR', nativeName: 'العربية', dir: 'rtl' }
  ];

  readonly lang = signal<NdLang>(this.readInitialLang());
  readonly dir = computed<'ltr' | 'rtl'>(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));

  private readonly fallbackDict = signal<Record<string, string>>({});
  private readonly activeDict = signal<Record<string, string>>({});
  private readonly cache = new Map<NdLang, Record<string, string>>();

  constructor() {
    void this.loadFallbackEnglish();

    effect(() => {
      const current = this.lang();
      this.platform.setLanguage(current);
      const direction = this.dir();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current;
        document.documentElement.dir = direction;
      }
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(LANG_STORAGE_KEY, current);
        } catch {
          // Ignore storage error
        }
      }
      void this.loadDictionary(current);
    });
  }

  setLang(code: NdLang): void {
    this.lang.set(code);
  }

  t(key: string): string {
    return this.activeDict()[key] ?? this.fallbackDict()[key] ?? key;
  }

  private async loadFallbackEnglish(): Promise<void> {
    try {
      const en = await firstValueFrom(
        this.http.get<Record<string, string>>('assets/i18n/en.json?v=contributions-footer-v1')
      );
      this.cache.set('en', en);
      this.fallbackDict.set(en);
      if (this.lang() === 'en') {
        this.activeDict.set(en);
      }
    } catch {
      // Tests or offline edge cases gracefully fall back to keys
    }
  }

  private async loadDictionary(code: NdLang): Promise<void> {
    const cached = this.cache.get(code);
    if (cached) {
      this.activeDict.set(cached);
      return;
    }
    try {
      const dict = await firstValueFrom(
        this.http.get<Record<string, string>>(`assets/i18n/${code}.json?v=contributions-footer-v1`)
      );
      this.cache.set(code, dict);
      if (this.lang() === code) {
        this.activeDict.set(dict);
      }
    } catch {
      this.activeDict.set(this.fallbackDict());
    }
  }

  private readInitialLang(): NdLang {
    if (typeof localStorage === 'undefined') return this.platform.language();
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'tr' || stored === 'en' || stored === 'de' || stored === 'ar') {
      return stored;
    }
    return this.platform.language();
  }
}


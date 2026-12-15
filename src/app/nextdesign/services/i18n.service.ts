import { WORKSPACE_NAMES } from '../../pages/home/workspace.copy';
import { HttpClient } from '@angular/common/http';
import { DestroyRef, Injectable, computed, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '@platform/core/auth/auth.service';
import { I18nService as PlatformI18nService, normalizeAppLanguage } from '@platform/core/i18n/i18n.service';

export type NdLang = ReturnType<PlatformI18nService['language']>;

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
  private readonly auth = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);

  readonly languages: LanguageOption[] = [
    { code: 'tr', shortLabel: 'TR', nativeName: 'Türkçe', dir: 'ltr' },
    { code: 'en', shortLabel: 'EN', nativeName: 'English', dir: 'ltr' },
    { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', dir: 'ltr' },
    { code: 'ar', shortLabel: 'AR', nativeName: 'العربية', dir: 'rtl' },
    { code: 'ku', shortLabel: 'KU', nativeName: 'Kurmancî', dir: 'ltr' },
    { code: 'es', shortLabel: 'ES', nativeName: 'Español', dir: 'ltr' },
    { code: 'zh-CN', shortLabel: 'ZH', nativeName: '简体中文', dir: 'ltr' },
    { code: 'ja', shortLabel: 'JA', nativeName: '日本語', dir: 'ltr' }
  ];

  readonly lang = signal<NdLang>(this.readInitialLang());
  readonly savingAccountLanguage = signal(false);
  readonly accountLanguageSaveFailed = signal(false);
  readonly legacyLanguage = this.platform.legacyLanguage;
  readonly dir = computed<'ltr' | 'rtl'>(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));

  private readonly fallbackDict = signal<Record<string, string>>({});
  private readonly activeDict = signal<Record<string, string>>({});
  private readonly cache = new Map<NdLang, Record<string, string>>();

  constructor() {
    void this.loadFallbackEnglish();

    effect(() => {
      const saved = this.auth.accountLocale();
      const language = saved ? normalizeAppLanguage(saved) : undefined;
      if (language) this.lang.set(language);
    });
    if (typeof window !== 'undefined') {
      const refresh = () => void this.auth.refreshAccountLocale();
      window.addEventListener('focus', refresh);
      this.destroyRef.onDestroy(() => window.removeEventListener('focus', refresh));
    }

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
    if (this.savingAccountLanguage() || !this.languages.some((language) => language.code === code)) return;
    this.lang.set(code);
    this.accountLanguageSaveFailed.set(false);
    if (!this.auth.isAuthenticated()) return;
    this.savingAccountLanguage.set(true);
    void this.auth.saveAccountLocale(code)
      .catch(() => this.accountLanguageSaveFailed.set(true))
      .finally(() => this.savingAccountLanguage.set(false));
  }

  t(key: string): string {
    if (key === 'nav.home') return WORKSPACE_NAMES[this.lang()];
    return this.activeDict()[key] ?? this.fallbackDict()[key] ?? key;
  }

  private async loadFallbackEnglish(): Promise<void> {
    try {
      const en = await firstValueFrom(
        this.http.get<Record<string, string>>('assets/i18n/en.json?v=human-centered-transformation-v1')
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
        this.http.get<Record<string, string>>(`assets/i18n/${code}.json?v=human-centered-transformation-v1`)
      );
      this.cache.set(code, dict);
      if (code === 'ku' || code === 'es' || code === 'zh-CN' || code === 'ja') this.platform.register(code, dict);
      if (this.lang() === code) {
        this.activeDict.set(dict);
      }
    } catch {
      if (this.lang() === code) this.activeDict.set(this.fallbackDict());
    }
  }

  private readInitialLang(): NdLang {
    if (typeof localStorage === 'undefined') return this.platform.language();
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    const option = this.languages.find((language) => language.code === stored);
    if (option) return option.code;
    return this.platform.language();
  }
}


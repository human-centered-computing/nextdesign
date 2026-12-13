import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { I18nService, normalizeAppLanguage } from './i18n.service';

describe('I18nService', () => {
  afterEach(() => {
    localStorage.removeItem('nextlife.language');
    document.documentElement.lang = 'tr';
    document.documentElement.dir = 'ltr';
  });

  it('uses Turkish by default and persists language changes', () => {
    const service = TestBed.inject(I18nService);

    expect(service.language()).toBe('tr');
    service.setLanguage('en');
    expect(service.translate('landing.platform')).toBe('Platform');
    expect(localStorage.getItem('nextlife.language')).toBe('en');
  });

  it('keeps eight choices and uses English where a legacy module lacks a dictionary', () => {
    const service = TestBed.inject(I18nService);
    expect(service.languages.map(({ code }) => code)).toEqual(['tr', 'en', 'de', 'ar', 'ku', 'es', 'zh-CN', 'ja']);
    service.setLanguage('ku');
    expect(service.language()).toBe('ku');
    expect(service.legacyLanguage()).toBe('en');
    expect(normalizeAppLanguage('zh_CN')).toBe('zh-CN');
    expect(normalizeAppLanguage('kmr-TR')).toBe('ku');
    expect(normalizeAppLanguage('zh-TW')).toBeUndefined();
  });

  it('enables right-to-left document direction for Arabic', () => {
    const service = TestBed.inject(I18nService);

    service.setLanguage('ar');

    expect(service.translate('landing.services')).toBe('الخدمات');
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
  });
});

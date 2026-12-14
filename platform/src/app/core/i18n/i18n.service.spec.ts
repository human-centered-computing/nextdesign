import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { I18nService, normalizeAppLanguage } from './i18n.service';

describe('I18nService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem('nextlife.language');
    document.documentElement.lang = 'tr';
    document.documentElement.dir = 'ltr';
  });

  it('uses the first supported browser preference and persists manual changes', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['fr-FR', 'tr-TR', 'en-US']);
    const service = TestBed.inject(I18nService);

    expect(service.language()).toBe('tr');
    service.setLanguage('en');
    expect(service.translate('landing.platform')).toBe('Platform');
    expect(localStorage.getItem('nextlife.language')).toBe('en');
  });

  it('uses English when no browser preference is supported', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['fr-FR']);
    expect(TestBed.inject(I18nService).language()).toBe('en');
  });

  it('keeps a previously saved manual selection over the browser preference', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['tr-TR']);
    localStorage.setItem('nextlife.language', 'ja');
    expect(TestBed.inject(I18nService).language()).toBe('ja');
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

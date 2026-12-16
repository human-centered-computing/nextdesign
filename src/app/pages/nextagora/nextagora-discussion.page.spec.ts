import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { afterEach, describe, expect, it } from 'vitest';
import { I18nService } from '../../nextdesign/services/i18n.service';
import { AGORA_DISCUSSION_SLUG, NextAgoraDiscussionPage } from './nextagora-discussion.page';

afterEach(() => TestBed.resetTestingModule());

function render(detail: boolean, locale: string): HTMLElement {
  TestBed.configureTestingModule({
    imports: [NextAgoraDiscussionPage],
    providers: [provideRouter([]),
      { provide: I18nService, useValue: { lang: signal(locale) } },
      { provide: ActivatedRoute, useValue: { snapshot: { data: { discussionDetail: detail } } } }
    ]
  });
  const fixture=TestBed.createComponent(NextAgoraDiscussionPage);
  fixture.detectChanges();
  return fixture.nativeElement;
}

describe('nextagora read-only pilot', () => {
  it('lists the Turkish topic under the umbrella and links to its stable address', () => {
    const page=render(false,'tr');
    expect(page.textContent).toContain('İnsan Merkezli Dönüşüm');
    expect(page.querySelector('a')?.getAttribute('href')).toBe('/nextagora/discussions/'+AGORA_DISCUSSION_SLUG);
  });
  it('renders public research references without embedding private records or model attributions', () => {
    const page=render(true,'tr');
    expect(page.querySelector('h1')?.textContent).toBe('Yapay Zekâ Çağında Yazılım Geliştirme Alanında İnsan Merkezli Dönüşüm: NextDeveloper Örneği');
    expect(page.textContent).not.toMatch(/Gemini|Claude|ChatGPT/);
    expect(page.querySelector('a[href*="nextroadmap/blob/"]')).toBeNull();
    expect(page.querySelector('a[href="https://github.com/human-centered-computing/nextagora/tree/main/NA-00000000001"]')).not.toBeNull();
    expect(page.textContent).toContain('canlı tartışma veya yanıt ekleme yok');
    expect(page.querySelector('[role=status]')?.textContent).toContain('Tartışma duraklatıldı');
    expect(page.querySelector('a[href="https://arxiv.org/abs/2507.09089"]')).not.toBeNull();
    expect(page.querySelector('form')).toBeNull();
  });
  it('falls back to English in other locales without overstating model evidence', () => {
    const page=render(true,'de');
    expect(page.querySelector('h1')?.textContent).toBe('Human-Centered Transformation in Software Development in the Age of AI: The NextDeveloper Case');
    expect(page.textContent).toContain('This discussion is not an experimental result or publication approval');
    expect(page.querySelector('section')?.lang).toBe('en');
  });
});

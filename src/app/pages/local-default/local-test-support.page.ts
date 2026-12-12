import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { I18nService } from '@platform/core/i18n/i18n.service';

export const TEST_GUIDE_ENDPOINT = '/api/nextsupport/online/nextsupport/guides';
type Guide = { title: string; excerpt: string };
const labels = {
  en: { intro: 'Synthetic test profile. Read-only guidance from the local NextSupport service.', loading: 'Loading guides…', empty: 'No guide was returned by NextSupport.', failed: 'The local NextSupport service could not return guides.', back: 'Back to modules' },
  tr: { intro: 'Kurgusal test profili. Yerel NextSupport servisinden salt okunur kılavuzlar.', loading: 'Kılavuzlar yükleniyor…', empty: 'NextSupport kılavuz döndürmedi.', failed: 'Yerel NextSupport servisi kılavuzları döndüremedi.', back: 'Modüllere dön' },
  de: { intro: 'Synthetisches Testprofil. Lesbare Anleitungen des lokalen NextSupport-Dienstes.', loading: 'Anleitungen werden geladen…', empty: 'NextSupport hat keine Anleitung zurückgegeben.', failed: 'Der lokale NextSupport-Dienst konnte keine Anleitungen liefern.', back: 'Zurück zu den Modulen' },
  ar: { intro: 'ملف اختبار اصطناعي. إرشادات للقراءة فقط من خدمة NextSupport المحلية.', loading: 'جارٍ تحميل الأدلة…', empty: 'لم تُرجع NextSupport أي دليل.', failed: 'تعذّر على خدمة NextSupport المحلية إرجاع الأدلة.', back: 'العودة إلى الوحدات' },
} as const;

@Component({
  selector: 'nd-local-test-support', standalone: true, imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.guide{padding:1rem 1.25rem;margin-block:.75rem}p{overflow-wrap:anywhere}`],
  template: `<section class="nd-card guide">
    <h1>NextSupport</h1><p>{{ text().intro }}</p><a routerLink="/home">{{ text().back }}</a>
    @switch (state()) {
      @case ('loading') { <p role="status">{{ text().loading }}</p> }
      @case ('failed') { <p role="alert">{{ text().failed }}</p> }
      @case ('loaded') {
        @for (guide of guides(); track $index) {
          <article data-testid="live-support-guide"><h2>{{ guide.title }}</h2><p>{{ guide.excerpt }}</p></article>
        } @empty { <p role="status">{{ text().empty }}</p> }
      }
    }
  </section>`
})
export class LocalTestSupportPage {
  private readonly i18n = inject(I18nService);
  readonly text = computed(() => labels[this.i18n.language()] ?? labels.en);
  readonly state = signal<'loading' | 'loaded' | 'failed'>('loading');
  readonly guides = signal<readonly Guide[]>([]);

  constructor() {
    inject(HttpClient).get<unknown>(TEST_GUIDE_ENDPOINT).pipe(takeUntilDestroyed()).subscribe({
      next: result => {
        if (!Array.isArray(result)) { this.state.set('failed'); return; }
        this.guides.set(result.slice(0, 8)
          .filter((item): item is Guide => !!item && typeof item.title === 'string' && typeof item.excerpt === 'string')
          .map(({ title, excerpt }) => ({ title: title.slice(0, 240), excerpt: excerpt.slice(0, 1600) })));
        this.state.set('loaded');
      },
      error: () => this.state.set('failed')
    });
  }
}

import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, finalize, takeUntil } from 'rxjs';
import { ApiClient } from '../../core/http/api-client.service';

interface Guide { title: string; url: string; excerpt: string }
interface Answer { answer: string; sources: Guide[] }
interface Turn { question: string; result: Answer }
interface ModuleOption { id: string; name: string; hasGuides: boolean }

@Component({
  selector: 'nl-online-support',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="support" aria-labelledby="online-support-title">
      <h1 id="online-support-title">Yapay zekâ teknik desteği</h1>
      <p>Modülünüzü seçin. Yanıtlar yapay zekâ tarafından hazırlanır; kaynakları kontrol edin ve parola gibi gizli bilgiler paylaşmayın.</p>
      <label for="support-module">Modül</label>
      <select id="support-module" [ngModel]="module()" (ngModelChange)="selectModule($event)" [disabled]="busy()">
        <option value="">Modül seçin</option>
        @if (module() && !selectedModule()) { <option [value]="module()" disabled>{{module()}} — erişim doğrulanamadı</option> }
        @for (item of modules(); track item.id) { <option [value]="item.id">{{item.name}}</option> }
      </select>
      <form (ngSubmit)="ask()">
        <label for="support-question">Teknik sorunuz</label>
        <textarea id="support-question" name="question" rows="3" maxlength="1600" [(ngModel)]="question"></textarea>
        <button type="submit" [disabled]="busy() || !selectedModule() || !question.trim()">Yapay zekâya sor</button>
      </form>
      <div role="status">
        @if (busy()) { <p>Yanıt hazırlanıyor…</p> }
        @if (error()) { <p>{{error()}}</p> }
      </div>
      <section aria-label="Destek konuşması">
        @for (turn of turns(); track $index) {
          <article><h2>{{turn.question}}</h2><p class="answer">{{turn.result.answer}}</p>
            @if (turn.result.sources.length) { <h3>Yanıta sağlanan kılavuzlar</h3> }
            <ul>@for (source of turn.result.sources; track source.url) {
              <li><a [href]="source.url" target="_blank" rel="noopener noreferrer">{{source.title}}</a></li>
            }</ul>
          </article>
        }
      </section>
      <h2>Kılavuzlara göz at</h2>
      @if (guides().length) {
        <ul>@for (guide of guides(); track guide.url) {
          <li><a [href]="guide.url" target="_blank" rel="noopener noreferrer">{{guide.title}}</a><p>{{guide.excerpt}}</p></li>
        }</ul>
      } @else if (module()) {
        <p>Bu modül için onaylı kılavuz henüz bulunmuyor veya erişim doğrulanamadı. Kaynak yeterli olmadan yanıt üretilmez.</p>
      }
      @if (module()) { <a [href]="fallbackGuide()">Seçili modülün kılavuz sayfası</a> }
      @else { <a href="/nextsupport">Tüm modül kılavuzları</a> }
    </section>
  `,
  styles: [`
    .support { max-width: 52rem; display: grid; gap: .6rem; }
    form { display: grid; gap: .6rem; }
    textarea, select { max-width: 100%; font: inherit; }
    button { justify-self: start; }
    article { border-block-end: 1px solid var(--nl-border); padding-block: .75rem; }
    .answer { white-space: pre-wrap; overflow-wrap: anywhere; }
  `]
})
export class OnlineSupportComponent {
  private readonly api = inject(ApiClient);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly contextChanged = new Subject<void>();
  readonly modules = signal<ModuleOption[]>([]);
  readonly module = signal('');
  readonly selectedModule = computed(() => this.modules().find(m => m.id === this.module()));
  readonly fallbackGuide = computed(() => '/nextsupport/' + encodeURIComponent(this.module()));
  readonly guides = signal<Guide[]>([]);
  readonly turns = signal<Turn[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  question = '';

  constructor() {
    this.api.get<ModuleOption[]>('nextsupport/online/modules').pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: modules => this.modules.set(modules),
      error: () => this.error.set('Modül erişimleri doğrulanamadı. Kılavuzlara göz atabilirsiniz.')
    });
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const selected = (params.get('module') ?? '').toLowerCase();
      if (selected === this.module()) return;
      this.contextChanged.next();
      this.module.set(selected);
      this.turns.set([]);
      this.guides.set([]);
      this.question = '';
      this.error.set('');
      if (selected) this.loadGuides(selected);
    });
  }

  selectModule(module: string): void {
    if (this.busy() || !this.modules().some(m => m.id === module)) return;
    void this.router.navigate([], {relativeTo: this.route, queryParams: {help: 'new', module, ticket: null, notification: null, kind: null}, queryParamsHandling: 'merge'});
  }

  private loadGuides(selected: string): void {
    this.api.get<Guide[]>(`nextsupport/online/${encodeURIComponent(selected)}/guides`)
      .pipe(takeUntil(this.contextChanged), takeUntilDestroyed(this.destroyRef))
      .subscribe({next: guides => this.guides.set(guides), error: () => {
        this.error.set('Seçili modülün kılavuzlarına erişim doğrulanamadı.');
      }});
  }

  ask(): void {
    const question = this.question.trim();
    if (!question || !this.selectedModule() || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.api.post<Answer>(`nextsupport/online/${this.module()}/answer`, {question})
      .pipe(takeUntil(this.contextChanged), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
      .subscribe({
        next: result => {
          this.turns.update(turns => [...turns.slice(-9), {question, result}]);
          this.question = '';
        },
        error: err => this.error.set(err.status === 401 || err.status === 403
          ? 'Çevrim içi destek için oturum veya modül yetkisi gerekli.'
          : 'Yapay zekâ desteği şu anda kullanılamıyor. Kılavuzlara göz atabilirsiniz.')
      });
  }
}

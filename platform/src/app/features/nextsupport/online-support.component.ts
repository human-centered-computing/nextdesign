import { ClipboardActionsComponent } from '../../shared/ui/clipboard-actions.component';
import { Component, DestroyRef, computed, effect, inject, input, output, signal, untracked } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Subject, finalize, takeUntil } from 'rxjs';
import { ApiClient } from '../../core/http/api-client.service';

interface Guide { title: string; url: string; excerpt: string }
interface Answer { answer: string; sources: Guide[] }
interface Turn { question: string; result: Answer }
interface SupportAction { id: string; route: string; label: string }
export function supportActions(module: string, answer: string): SupportAction[] {
  if (module !== 'nextvoice') return [];
  const text = answer.toLocaleLowerCase('tr');
  const actions: SupportAction[] = [];
  if (/yeni geri bildirim.{0,45}aç[ıi]n/.test(text)) {
    actions.push({id: 'nextvoice-new-feedback', route: '/nextvoice', label: 'Yeni geri bildirim'});
  }
  if (/gönder(?:in| düğmesine| butonuna)(?!me)/.test(text)) {
    actions.push({id: 'nextvoice-send-feedback', route: '/nextvoice', label: 'Gönder'});
  }
  return actions;
}
interface ModuleOption { id: string; name: string; hasGuides: boolean }

@Component({
  selector: 'nl-online-support',
  standalone: true,
  imports: [FormsModule, ClipboardActionsComponent],
  template: `
    <section class="support" aria-labelledby="online-support-title">
      <h2 id="online-support-title">{{ selectedModule()?.name || 'Yapay zekâ teknik desteği' }}</h2>
      <p>{{ selectedModule() ? 'Yapay zekâ teknik desteği' : 'Destek almak istediğiniz modülü seçin.' }} Parola veya erişim anahtarı paylaşmayın.</p>
      <label for="support-module">Modül</label>
      <select id="support-module" [ngModel]="module()" (ngModelChange)="selectModule($event)" [disabled]="busy()">
        <option value="">Modül seçin</option>
        @if (module() && !selectedModule()) { <option [value]="module()" disabled>{{module()}} — erişim doğrulanamadı</option> }
        @for (item of modules(); track item.id) { <option [value]="item.id">{{item.name}}</option> }
      </select>
      <div class="support-controls">
        @if (selectedModule()) {
          <button type="button" [attr.aria-expanded]="examplesOpen()" (click)="examplesOpen.update(open => !open)">Örnek sorular</button>
        }
        @if (turns().length || busy()) {
          <button type="button" (click)="newChat()">Yeni sohbet</button>
        }
      </div>
      @if (examplesOpen()) {
        <ul class="support-examples">
          @for (example of examples(); track example) {
            <li><button type="button" [disabled]="busy()" (click)="question = example">{{example}}</button></li>
          }
        </ul>
      }
      <form (ngSubmit)="ask()">
        <label for="support-question">Teknik sorunuz</label>
        <div class="nd-clipboard-field">
          <textarea class="nd-clipboard-field__input" #supportQuestion id="support-question" name="question" rows="3" maxlength="1600" [(ngModel)]="question" [disabled]="busy()"></textarea>
          <div class="nd-clipboard-field__actions">
            <nd-clipboard-actions [field]="supportQuestion" [(value)]="question" [locked]="busy()" />
          </div>
        </div>
        <button type="submit" [disabled]="busy() || !selectedModule() || !question.trim()">Yapay zekâya sor</button>
      </form>
      <div role="status">
        @if (busy()) { <p>Yanıt hazırlanıyor…</p> }
        @if (error()) { <p>{{error()}}</p> }
      </div>
      <section aria-label="Destek konuşması">
        @for (turn of turns(); track $index) {
          <article><h2>{{turn.question}}</h2><p class="answer">{{turn.result.answer}}</p>
            @if ($last && !busy()) {
              <div class="support-controls" aria-label="Yanıtta bahsedilen butonlar">
                @for (action of actionsFor(turn); track action.id) {
                  <button type="button" class="support-action nd-support-pulse" (click)="showAction(action)">{{action.label}} butonunu göster</button>
                }
              </div>
            }
            @if (turn.result.sources.length) {
              <details><summary>Yanıtın kaynakları</summary>
                <ul>@for (source of turn.result.sources; track source.url) {
                  <li><a [href]="source.url" target="_blank" rel="noopener noreferrer">{{source.title}}</a></li>
                }</ul>
              </details>
            }
          </article>
        }
      </section>
    </section>
  `,
  styles: [`
    .support { max-width: 52rem; display: grid; gap: .6rem; }
    form { display: grid; gap: .6rem; }
    textarea, select { max-width: 100%; font: inherit; }
    button { justify-self: start; }
    .support-controls { display: flex; flex-wrap: wrap; gap: .5rem; }
    .support-examples { margin: 0; }
    article { border-block-end: 1px solid var(--nl-border); padding-block: .75rem; }
    .answer { white-space: pre-wrap; overflow-wrap: anywhere; }
  `]
})
export class OnlineSupportComponent {
  private readonly api = inject(ApiClient);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  readonly revealingAction = output<void>();
  readonly examplesOpen = signal(false);
  readonly examples = computed(() => {
    const selected = this.selectedModule();
    if (!selected) return [];
    return selected.id === 'nextvoice'
      ? ['NextVoice’ta yeni geri bildirim nasıl gönderilir?', 'NextVoice’ta ses kaydı yapabilir miyim?']
      : [`${selected.name} ne işe yarar?`, `${selected.name} kullanmaya nasıl başlarım?`];
  });
  private readonly contextChanged = new Subject<void>();
  readonly modules = signal<ModuleOption[]>([]);
  readonly module = signal('');
  readonly selectedModule = computed(() => this.modules().find(m => m.id === this.module()));
  readonly inlineModule = input<string | null>(null);
  private readonly query = toSignal(this.route.queryParamMap, {initialValue: this.route.snapshot.queryParamMap});
  readonly turns = signal<Turn[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  question = '';

  constructor() {
    this.api.get<ModuleOption[]>('nextsupport/online/modules').pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: modules => this.modules.set(modules),
      error: () => this.error.set('Modül erişimleri doğrulanamadı.')
    });
    effect(() => {
      const selected = (this.inlineModule() ?? this.query().get('module') ?? '').toLowerCase();
      untracked(() => this.changeModule(selected));
    });
  }

  private changeModule(selected: string): void {
    if (selected === this.module()) return;
    this.module.set(selected);
    this.newChat();
  }

  newChat(): void {
    this.clearHighlight();
    this.contextChanged.next();
    this.examplesOpen.set(false);
    this.turns.set([]);
    this.question = '';
    this.error.set('');
  }

  selectModule(module: string): void {
    if (this.busy() || !this.modules().some(m => m.id === module)) return;
    if (this.inlineModule() !== null) { this.changeModule(module); return; }
    void this.router.navigate([], {relativeTo: this.route, queryParams: {help: 'new', module, ticket: null, notification: null, kind: null}, queryParamsHandling: 'merge'});
  }

  private clearHighlight(): void {
    this.document.querySelectorAll('.nd-support-highlight').forEach(el => el.classList.remove('nd-support-highlight'));
  }

  actionsFor(turn: Turn): SupportAction[] {
    const actions = supportActions(this.module(), turn.result.answer);
    if (this.router.url.split(/[?#]/, 1)[0] !== '/nextvoice') return actions;
    return actions.filter(action => !!this.document.getElementById(action.id));
  }

  async showAction(action: SupportAction): Promise<void> {
    const router = this.router;
    const document = this.document;
    const window = document.defaultView;
    this.clearHighlight();
    this.revealingAction.emit();
    if (router.url.split(/[?#]/, 1)[0] !== action.route &&
        !await router.navigateByUrl(action.route)) return;
    window?.requestAnimationFrame(() => {
      const element = document.getElementById(action.id);
      if (!element || !window) return;
      element.classList.add('nd-support-highlight');
      element.scrollIntoView({block: 'center', behavior: 'instant'});
      element.focus({preventScroll: true});
      window.setTimeout(() => element.classList.remove('nd-support-highlight'), 4500);
    });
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
          : 'Yapay zekâ desteği şu anda kullanılamıyor.')
      });
  }
}

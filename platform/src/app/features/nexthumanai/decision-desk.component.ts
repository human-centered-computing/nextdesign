import { HttpContext } from '@angular/common/http';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { EMPTY, defer, finalize, map, of, switchMap, tap, timeout } from 'rxjs';
import { ApiClient } from '../../core/http/api-client.service';
import { SKIP_GLOBAL_ERROR_TOAST } from '../../core/http/api-error.interceptor';
import { ClipboardActionsComponent } from '../../shared/ui/clipboard-actions.component';

const ROUTE = 'llama-confidential';
const CONNECTION = 'llama-confidential-local';
const MODEL = 'qwen3-06b-llama';
const DEEP = {id:'llama-large-confidential',connectionId:'llama-large-confidential-local',modelId:'qwen3-8b-strict-llama'};
interface DecisionAgent { id:string; name:string; modelId:string; connectionId:string; protectedLocal:boolean }
type ChosenModel = {id:string; modelId:string; connectionId:string; protectedLocal:boolean; agent?:boolean};
const INSUFFICIENT = 'Gizlilik eşiği nedeniyle toplu ölçümler paylaşılmadı.';
type Center = 'dark' | 'light' | 'human' | 'quick';
interface Provider { id: string; connectionId: string; modelId: string; classification: string; enabled: boolean; local: boolean; localTransport: boolean; hybrid: boolean }
interface Result { module: string; text: string; connectionId: string; modelId: string; fallbackUsed: boolean; requiresHumanReview: boolean; verified: boolean; executedActions: unknown[] }

interface Metrics { available: boolean; minimumVisible: number|null; approvedPercentBand: number|null; rejectedPercentBand: number|null }
function metricsEvidence(value: Metrics): string {
  if (value?.available === false) return INSUFFICIENT;
  const numbers = [value?.minimumVisible,value?.approvedPercentBand,value?.rejectedPercentBand];
  if (value?.available !== true || !numbers.every(x => typeof x === 'number' && Number.isInteger(x) && x % 10 === 0)
      || value.minimumVisible! < 20 || value.minimumVisible! > 1000 || value.approvedPercentBand! < 0 || value.approvedPercentBand! > 90
      || value.rejectedPercentBand! < 0 || value.rejectedPercentBand! > 90
      || value.approvedPercentBand! + value.rejectedPercentBand! > 100) throw new Error('invalid metrics');
  return `NextApproval, oturum sahibine görünür kayıtlar: örneklem en az ${value.minimumVisible}; onay yüzdesi bandı alt sınırı ${value.approvedPercentBand}; ret bandı alt sınırı ${value.rejectedPercentBand}. Bantlar 10 puanlık. Bunlar hata oranı değildir; süre verisi yok.`;
}

const instruction: Record<Center, string> = {
  quick: 'Türkçe yaz. Bir somut risk, en önemli eksik bilgi ve ölçülebilir küçük bir deneme öner.',
  dark: 'Türkçe yaz. Somut bir risk, etkilenen rol ve eksik kanıtı belirt.',
  light: 'Türkçe yaz. Geri alınabilir küçük bir deneme ve ölçülecek sonucu öner.',
  human: 'Türkçe yaz. İki görüşün faydasını, riskini ve neyin henüz bilinmediğini özetle.',
};
const caseLabel: Record<string, string> = {question:'Vaka',evidence:'Kanıt',dark:'Risk görüşü',light:'Seçenek görüşü'};

class ModelFormatError extends Error {}

function answer(result: Result, selected: ChosenModel): string {
  if (result?.module !== 'NextHumanAI' || result?.connectionId !== selected.connectionId || result?.modelId !== selected.modelId ||
      result.fallbackUsed !== false || result.requiresHumanReview !== true || result.verified !== false ||
      !Array.isArray(result.executedActions) || result.executedActions.length || typeof result.text !== 'string') throw new Error('unverified');
  let text = result.text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim()
    .replace(/\s*<\/data>\s*$/i, '').trim()
    .replace(/^`{3}(?:json|text)?\s*([\s\S]*?)\s*`{3}$/i, '$1').trim();
  if (text.startsWith('{')) {
    let payload: unknown;
    try { payload = JSON.parse(text); } catch { throw new ModelFormatError(); }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new ModelFormatError();
    const item = payload as Record<string, unknown>;
    const chosen = [item['answer'], item['yanıt'], item['cevap'], item['text']].find(x => typeof x === 'string');
    const visible = chosen ?? (item['role'] === 'assistant' ? item['content'] : undefined);
    if (typeof visible !== 'string') throw new ModelFormatError();
    text = visible.trim();
  }
  if (!text || text.length > 2000 || /<\/?(?:think|data)>|^\s*[\[{]|(?:^|\n)\s*(?:system|assistant|user|role|content)\s*:/i.test(text)) throw new ModelFormatError();
  return text;
}

@Component({
  selector: 'nl-decision-desk',
  standalone: true,
  imports: [FormsModule, ClipboardActionsComponent],
  template: `
    <section class="desk" aria-labelledby="decision-desk-title">
      <div><h3 id="decision-desk-title">Karar Masası</h3>
      <p>Hızlı inceleme veya iki bağımsız görüş ve bir yapay zekâ özeti. Son karar sende.</p></div>
      <form (ngSubmit)="analyze(mode)">
        <label for="decision-question">Hangi kararı değerlendirelim?</label>
        <div class="nd-clipboard-field">
          <textarea class="nd-clipboard-field__input" id="decision-question" name="question" #questionField rows="4" maxlength="1200"
            placeholder="Örn. NextApproval’da ikinci onay adımı kaldırılmalı mı?" [(ngModel)]="question" [disabled]="!!phase()"></textarea>
          <div class="nd-clipboard-field__actions"><nd-clipboard-actions [field]="questionField" [(value)]="question" [locked]="!!phase()" /></div>
        </div>
        <label>Model veya ajan
          <select name="selectedModel" [ngModel]="choice" (ngModelChange)="selectModel($event)" [disabled]="!!phase()">
            <option value="fast">Hızlı düşün · Qwen 0.6B</option>
            <option value="deep" [disabled]="!deepReady()">Derin düşün · Qwen 8B{{deepReady() ? '' : ' (hazır değil)'}}</option>
            @for (agent of agents(); track agent.id) {<option [value]="'agent:'+agent.id">{{agent.name}} · {{agent.protectedLocal ? 'Sıkı yerel' : 'Yalnız açık içerik'}}</option>}
          </select>
        </label>
        <p class="note">Ajanlarını NextAI → Ajanlar bölümünden yönetebilirsin. Parola ve kişisel veri ekleme.</p>
        @if (publicChoice()) {
          <label><input type="checkbox" name="publicConfirmed" [(ngModel)]="publicConfirmed" [disabled]="!!phase()" />
            Bu metin herkese açık ve seçili sağlayıcıya gönderilebilir. Kurum verisi eklenmez.</label>
        }
        <label><input type="checkbox" name="withApproval" [(ngModel)]="withApproval" [disabled]="!!phase() || publicChoice()" /> NextApproval toplu ölçümlerini ekle</label>
        <label>İnceleme biçimi <select name="reviewMode" [(ngModel)]="mode" [disabled]="!!phase()"><option value="three" [disabled]="publicChoice()">Üç merkez (ayrıntılı)</option><option value="quick">Hızlı (tek çağrı)</option></select></label>
        <div class="controls">
          <button class="nd-btn" type="submit" [disabled]="!!phase() || !question.trim() || (publicChoice() && !publicConfirmed)">{{mode === 'quick' ? (choice === 'deep' ? 'Derin düşün' : choice === 'fast' ? 'Hızlı incele' : 'Ajanla incele') : 'Üç merkezle incele'}}</button>
          @if (reviewed() || note()) { <button class="nd-btn" type="button" [disabled]="!!phase()" (click)="reset()">Yeni inceleme</button> }
        </div>
      </form>
      <div role="status">@if (phase()) { <p>{{phase()}}</p> } @if (error()) { <p>{{error()}}</p> }</div>
      @if (reviewed()) {
        <p class="note">İncelenen soru: {{reviewed()}}</p>
        @if (evidence()) { <p class="note"><strong>Kaynak: NextApproval</strong> · {{evidence()}}</p> }
        <div class="centers">
          @if (dark()) { <article class="dark"><h4>Karanlık Yapay Zekâ</h4><p>{{dark()}}</p></article> }
          @if (light()) { <article class="light"><h4>Aydınlık Yapay Zekâ</h4><p>{{light()}}</p></article> }
        </div>
        @if (human()) {
          <article><h4>{{reviewMode() === 'quick' ? (reviewChoice() === 'deep' ? 'Derin inceleme' : reviewChoice() === 'fast' ? 'Hızlı inceleme' : 'Ajan incelemesi') : 'İnsan Yapay Zekâ'}}</h4><p class="note">Yapay zekâ özeti · karar veya onay değildir</p><p>{{human()}}</p></article>
          <form class="human-note" (ngSubmit)="record()">
            <label for="decision-note">Benim karar notum</label>
            <textarea id="decision-note" name="note" rows="3" maxlength="1200" [(ngModel)]="decision" placeholder="Kararım veya karar vermeden önce istediğim bilgi…"></textarea>
            <button class="nd-btn" type="submit" [disabled]="!decision.trim()">Bu oturuma not et</button>
            @if (note()) { <p role="status"><b>Oturum notu:</b> {{note()}}</p> }
            <p class="note">Not bu ekranda kalır. Hiçbir onay veya işlem başlatılmaz.</p>
          </form>
        }
      }
    </section>
  `,
  styles: [`
    .desk,form { display:grid;gap:.55rem;min-width:0; }
    h3,h4,p { margin:.15rem 0; }
    .note { font-size:.82rem; }
    textarea { width:100%;font:inherit;color:inherit;resize:vertical;min-width:0; }
    .controls,.centers { display:flex;flex-wrap:wrap;gap:.55rem; }
    .centers article { flex:1 1 12rem; }
    article,.human-note { border:1px solid var(--nl-border, #7b8494);border-radius:.65rem;padding:.65rem; }
    article p { white-space:pre-wrap;overflow-wrap:anywhere; }
    .dark { border-inline-start:4px solid #6f6896; }
    .light { border-inline-start:4px solid #b28924; }
    button { justify-self:start; }
  `],
})
export class DecisionDeskComponent implements OnInit {
  private readonly api = inject(ApiClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly options = {context: new HttpContext().set(SKIP_GLOBAL_ERROR_TOAST, true)};
  readonly phase = signal('');
  readonly error = signal('');
  readonly reviewed = signal('');
  readonly dark = signal('');
  readonly light = signal('');
  readonly human = signal('');
  readonly note = signal('');
  readonly evidence = signal('');
  readonly reviewMode = signal<'three' | 'quick'>('three');
  mode: 'three' | 'quick' = 'quick';
  readonly reviewChoice = signal('fast');
  choice = 'fast';
  publicConfirmed = false;
  readonly agents = signal<DecisionAgent[]>([]);
  readonly deepReady = signal(false);
  ngOnInit(): void {
    this.api.get<Provider[]>('nextai/gateway/v1/providers',this.options).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: routes => this.deepReady.set(Array.isArray(routes) && routes.some(p => this.strictProvider(p,DEEP))),error:()=>{}});
    this.api.get<DecisionAgent[]>('nextai/decision-desk/agents',this.options).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: agents => this.agents.set(Array.isArray(agents)?agents:[]),error:()=>{}});
  }
  publicChoice(): boolean {
    return this.choice.startsWith('agent:') && this.agents().find(a=>a.id===this.choice.slice(6))?.protectedLocal===false;
  }
  selectModel(choice: string): void {
    this.choice=choice; this.publicConfirmed=false;
    if(choice==='fast'||choice==='deep')this.mode='quick';
    if(this.publicChoice()){this.withApproval=false;this.mode='quick';}
  }
  private strictProvider(p: Provider, expected: {id:string;connectionId:string;modelId:string}): boolean {
    return p.id===expected.id && p.connectionId===expected.connectionId && p.modelId===expected.modelId && p.enabled===true &&
      p.local===true && p.localTransport===true && p.hybrid===false && p.classification==='CONFIDENTIAL';
  }
  withApproval = false;
  question = '';
  decision = '';

  reset(): void {
    if (this.phase()) return;
    this.question = '';
    this.withApproval = false;
    this.publicConfirmed = false;
    this.clearReview();
  }

  private clearReview(): void {
    this.error.set(''); this.reviewed.set(''); this.dark.set(''); this.light.set(''); this.human.set(''); this.note.set('');
    this.decision = '';
    this.evidence.set('');
  }

  record(): void {
    if (!this.phase() && this.human() && this.decision.trim()) this.note.set(this.decision.trim());
  }

  private draft(center: Center, data: Record<string, string>, selected: ChosenModel, publicConfirmed: boolean) {
    return defer(() => {
      this.phase.set({quick:selected.id===DEEP.id ? 'Derin yerel inceleme hazırlanıyor…' : 'Seçilen model inceleme hazırlıyor…',dark:'Karanlık merkez riskleri inceliyor…',light:'Aydınlık merkez seçenekleri inceliyor…',human:'İnsan Yapay Zekâ özeti hazırlanıyor…'}[center]);
      const text = Object.entries(data).filter(([,value])=>!!value)
        .map(([key,value])=>caseLabel[key] + ': ' + value).join('\n')
        + '\n' + instruction[center] + ' Vakanın sözlerini tekrarlama. Kesin karar verme.';
      const request = selected.agent
        ? this.api.post<Result>('nextai/decision-desk/agents/'+encodeURIComponent(selected.id)+'/generate',
          {text,center,modelId:selected.modelId,connectionId:selected.connectionId,publicConfirmed},this.options)
        : this.api.post<Result>('nextai/gateway/v1/providers/' + selected.id + '/generate',
          {module:'NextHumanAI',purpose:'decision_desk_'+center,dataClassification:'CONFIDENTIAL',text,maxOutputTokens:180},this.options);
      return request.pipe(timeout(selected.id===DEEP.id ? 90000 : 65000),map(r=>answer(r,selected)));
    });
  }

  analyze(mode: 'three' | 'quick' = 'three'): void {
    const question = this.question.trim();
    if (this.phase() || !question || question.length > 1200) return;
    const withApproval = this.withApproval;
    const publicConfirmed = this.publicConfirmed;
    this.publicConfirmed=false;
    const named = this.choice.startsWith('agent:');
    const builtIn = this.choice==='deep' ? DEEP : {id:ROUTE,connectionId:CONNECTION,modelId:MODEL};
    const agent = named ? this.agents().find(a=>a.id===this.choice.slice(6)) : undefined;
    const selected: ChosenModel = agent ? {...agent,agent:true} : {...builtIn,protectedLocal:true};
    if ((named&&!agent)||(!selected.protectedLocal&&(!publicConfirmed||withApproval||mode!=='quick'))) {
      this.error.set('Seçilen ajan kullanılamıyor veya bu içerik için uygun değil.');return;
    }
    this.clearReview();
    this.reviewed.set(question);
    this.reviewMode.set(mode);
    this.reviewChoice.set(this.choice);
    this.phase.set('Seçilen model kontrol ediliyor…');
    const routeCheck = named
      ? this.api.get<DecisionAgent[]>('nextai/decision-desk/agents',this.options).pipe(map(rows=>rows.some(a=>
          a.id===selected.id && a.modelId===selected.modelId && a.connectionId===selected.connectionId && a.protectedLocal===selected.protectedLocal)))
      : this.api.get<Provider[]>('nextai/gateway/v1/providers',this.options).pipe(map(rows=>rows.some(p=>this.strictProvider(p,builtIn))));
    routeCheck.pipe(
        timeout(10000),
        switchMap(available => {
          if(!available)throw new Error('route unavailable');
          return withApproval
            ? this.api.get<Metrics>('nextapproval/decision-desk/metrics',this.options).pipe(timeout(10000),map(metricsEvidence))
            : of('');
        }),
        tap(evidence => this.evidence.set(evidence)),
        switchMap(evidence => {
          if (evidence === INSUFFICIENT) {
            this.error.set('Bu kaynakla inceleme başlatılmadı. İstersen kaynak seçimini kaldırıp yalnızca yazdığın soru ile inceleyebilirsin.');
            return EMPTY;
          }
          return mode === 'quick'
            ? this.draft('quick',{question,evidence},selected,publicConfirmed)
            : this.draft('dark',{question,evidence},selected,publicConfirmed).pipe(
              tap(value => this.dark.set(value)),
              switchMap(() => this.draft('light',{question,evidence},selected,publicConfirmed)),
              tap(value => this.light.set(value)),
              switchMap(() => this.draft('human',{question,evidence,dark:this.dark(),light:this.light()},selected,publicConfirmed)),
            );
        }),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.phase.set(''))
      )
      .subscribe({
        next: value => this.human.set(value),
        error: (failure: unknown) => this.error.set(failure instanceof ModelFormatError
          ? 'İnceleme tamamlanamadı. Seçilen model geçerli biçimde bir yanıt vermedi. Başka sağlayıcıya geçilmedi.'
          : 'İnceleme tamamlanamadı. Seçilen model veya veri kaynağına erişilemedi. Başka sağlayıcıya geçilmedi.'),
      });
  }
}

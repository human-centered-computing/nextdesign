import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

const allotment = 100;
export function validPracticeAmount(raw: string, balance: number): number | null {
  const value = Number(raw);
  return /^[0-9]+$/.test(raw.trim()) && Number.isSafeInteger(value) && value > 0 && value <= balance
    ? value : null;
}

@Component({
  standalone: true,
  selector: 'nl-wallet-practice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article aria-labelledby="practice-title">
      <h2 id="practice-title">Cüzdan alıştırması</h2>
      <p>Bu tarayıcı içi simülasyon yalnızca deneme birimleri kullanır. Gerçek cüzdan, anahtar veya zincir işlemi oluşturmaz.</p>
      @if (!opened()) {
        <button class="nd-btn nd-btn--primary" type="button" (click)="opened.set(true)">Cüzdan dersini aç</button>
      } @else {
        <dl class="balances">
          <div><dt>Birinci cüzdan</dt><dd data-testid="first-balance">{{ first() }}</dd></div>
          <div><dt>İkinci cüzdan</dt><dd data-testid="second-balance">{{ second() }}</dd></div>
          <div><dt>Toplam</dt><dd>{{ total() }}</dd></div>
        </dl>
        <ol>
          <li>
            <button type="button" [disabled]="connected()" (click)="connect()">İki deneme cüzdanı oluştur</button>
            <p>Gerçek cüzdanda adresi bağlamak tek başına para göndermez.</p>
          </li>
          <li>
            <button type="button" [disabled]="!connected() || total() > 0" (click)="allocate()">100 deneme birimi tahsis et</button>
            <p>Örnek emek kaydından sonra ilk cüzdana yeni birimler eklenir.</p>
          </li>
          <li>
            <label for="practice-amount">Deneme gönderim miktarı</label>
            <input id="practice-amount" type="number" min="1" [max]="first()" step="1"
              [value]="amount()" [disabled]="total() === 0" (input)="setAmount($event)">
            <button type="button" [disabled]="validAmount() === null" (click)="preview()">Gönderimi incele</button>
            @if (pending(); as quantity) {
              <p>Alıcı: İkinci deneme cüzdanı. Miktar: {{ quantity }} deneme birimi.</p>
              <button type="button" (click)="send()">Deneme aktarımını onayla</button>
            }
            <p>Gönderim birimleri taşır. Toplam değişmez.</p>
          </li>
        </ol>
        <p role="status">{{ status() }}</p>
        <button class="nd-btn nd-btn--soft" type="button" (click)="reset()">Alıştırmayı sıfırla</button>
      }
    </article>
  `,
  styles: [`
    :host { display: block; }
    article { border: 1px solid var(--nd-border, #d8e0e4); padding: 1rem; border-radius: .8rem; margin-block: 1rem; }
    h2 { margin-top: 0; }
    .balances { display: flex; flex-wrap: wrap; gap: 1.5rem; }
    dd { margin: 0; font-size: 1.35rem; font-weight: 700; }
    li { margin-bottom: 1rem; }
    li p { margin: .35rem 0; }
    label { display: block; }
    input { width: 7rem; margin: .25rem .5rem .25rem 0; }
    button { cursor: pointer; }
    button:disabled { cursor: default; }
  `],
})
export class WalletPracticeComponent {
  readonly opened = signal(false);
  readonly connected = signal(false);
  readonly first = signal(0);
  readonly second = signal(0);
  readonly total = computed(() => this.first() + this.second());
  readonly amount = signal('25');
  readonly validAmount = computed(() => validPracticeAmount(this.amount(), this.first()));
  readonly pending = signal<number | null>(null);
  readonly status = signal('İlk adım: iki deneme cüzdanı oluştur.');

  connect() {
    if (this.connected()) return;
    this.connected.set(true);
    this.status.set('İki deneme cüzdanı hazır. Şimdi ilk cüzdana deneme birimi tahsis et.');
  }

  allocate() {
    if (!this.connected() || this.total() > 0) return;
    this.first.set(allotment);
    this.status.set('İlk cüzdana 100 deneme birimi eklendi.');
  }

  setAmount(event: Event) {
    this.amount.set((event.target as HTMLInputElement).value);
    this.pending.set(null);
  }

  preview() {
    this.pending.set(this.validAmount());
  }

  send() {
    const value = this.pending();
    if (value === null || value !== this.validAmount()) return;
    this.pending.set(null);
    this.first.update(n => n - value);
    this.second.update(n => n + value);
    this.status.set(`${value} deneme birimi aktarıldı. Toplam ${this.total()} olarak kaldı.`);
  }

  reset() {
    this.pending.set(null);
    this.amount.set('25');
    this.first.set(0);
    this.second.set(0);
    this.connected.set(false);
    this.status.set('İlk adım: iki deneme cüzdanı oluştur.');
  }
}

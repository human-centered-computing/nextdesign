import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'nl-nextlifecoin-overview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<main class="coin" aria-labelledby="coin-title">'
    + '<p class="badge">NextLifeCoin</p><h1 id="coin-title">Cüzdan · Genel Bakış</h1>'
    + '<p>NextID kimliğine bağlı cüzdan, bakiye ve gönderim durumu burada görünür.</p><p><a routerLink="/nextteach/nextlifecoin">Yerel cüzdan eğitimini aç</a></p>'
    + '<div class="cards"><section><h2>Cüzdan hesabı</h2><p>Gerçek hesap bağlantısı henüz etkin değil.</p>'
    + '<button type="button" disabled>Cüzdanı etkinleştir</button></section>'
    + '<section><h2>Bakiye</h2><p>Bakiye henüz doğrulanmadı.</p></section>'
    + '<section><h2>Gönderim</h2><p>Aktarım, gerçek cüzdan etkinleşince kullanılabilir.</p>'
    + '<button type="button" disabled>Gönder</button></section></div></main>',
  styles: [':host{display:block}.coin{padding:1.2rem}.badge{font-weight:700}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.75rem}.cards section{border:1px solid var(--nd-border,#d6dee3);padding:1rem;border-radius:.75rem}h2{margin-top:0}button{padding:.55rem .75rem}']
})
export class NextLifeCoinOverviewComponent {}

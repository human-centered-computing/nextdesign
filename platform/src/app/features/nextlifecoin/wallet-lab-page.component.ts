import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  standalone: true,
  selector: 'nl-wallet-lab-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [':host{display:block;padding:1rem}iframe{width:100%;min-height:47rem;border:0}'],
  template: '<h1>NextLifeCoin · Cüzdan</h1>'
    + '<p>Yerel eğitim. Gerçek NextID hesabına anahtar, bakiye veya tahsis yazılmaz.</p>'
    + '<p>İlk adım: deneme cüzdanını oluştur. Bu adım para göndermez.</p>'
    + '@if (opened()) { <iframe src="http://127.0.0.1:8327/nextlifecoin/"'
    + ' title="NextLifeCoin yerel cüzdan eğitimi" sandbox="allow-scripts allow-same-origin" referrerpolicy="no-referrer"></iframe>'
    + ' } @else { <button type="button" (click)="opened.set(true)">Cüzdan dersini aç</button> }'
    + '<p>Deneme servisi açık değilse NextLifeCoin yerel eğitim başlatıcısını çalıştır.</p>'
})
export class WalletLabPageComponent {
  readonly opened = signal(false);
}

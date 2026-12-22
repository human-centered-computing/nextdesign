import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WalletPracticeComponent } from './egitimler/nextlifecoin/wallet-practice.component';
import { workspacePartModule } from '../workspace-parts/workspace-parts';

@Component({
  standalone: true,
  selector: 'nl-nextteach-local-modules',
  imports: [RouterLink, WalletPracticeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [':host{display:block;padding:1rem}article{border:1px solid var(--nd-border,#d8e0e4);padding:1rem;border-radius:.8rem}h1{margin-top:.4rem}'],
  template: '<p>NextTeach · Modül eğitimleri</p>'
    + '@if (!lessonId()) {'
    + '<h1>NextTeach · Genel Bakış</h1><p>Bir modül seçip uygulamalı eğitimini aç.</p>'
    + '<article><h2>NextLifeCoin</h2><p>Cüzdan oluşturma, bakiye ve deneme aktarımı.</p>'
    + '<a routerLink="/nextteach/nextlifecoin">Uygulamalı cüzdan dersi</a></article>'
    + '<article><h2>NextNotify</h2><p>Bildirimleri filtreleme, ayrıntıları okuma ve tercihleri bulma.</p>'
    + '<a routerLink="/nextteach/nextnotify">Bildirim eğitimini aç</a></article>'
    + '<article><h2>NextOrg</h2><p>Kurum ağacında gezinin ve birimleri bulun.</p>'
    + '<a routerLink="/nextteach/nextorg">NextOrg eğitimini aç</a></article>'
    + ' } @else {<a routerLink="/nextteach">← NextTeach Genel Bakış</a>'
    + '<h1>{{ selectedName() }} · Eğitim</h1>'
    + '@if (lessonId() === "nextlifecoin") {'
    + '<p>İçerik: uygulamalı yerel eğitim. Video henüz eklenmedi.</p><nl-wallet-practice />'
    + ' } @else if (lessonId() === "nextnotify") {'
    + '<article><h2>Bildirim merkezini kullan</h2><p>Bu başlangıç alıştırması ayarlarınızı değiştirmez.</p>'
    + '<ol><li>Bildirim merkezini aç. Okunmamış bir bildirim varsa durum filtresiyle bul.</li>'
    + '<li>Bildirimin ayrıntısını aç ve hangi modülden geldiğine bak.</li>'
    + '<li>Bildirim tercihlerini bul. Bir değişiklik yapmadan önce hangi kanalı etkilediğini kontrol et.</li></ol>'
    + '<a routerLink="/nextnotify">NextNotify’ı aç</a></article>'
    + ' } @else if (lessonId() === "nextorg") {'
    + '<article><h2>Kurumlar ve birimler</h2><p>İhtiyacınıza uygun adımı seçin. Eğitim kurum kayıtlarını değiştirmez.</p>'
    + '<label for="nextorg-learning-goal">Ne öğrenmek istiyorsunuz?</label> '
    + '<select id="nextorg-learning-goal" #goal [value]="nextOrgGoal()" (change)="nextOrgGoal.set(goal.value)">'
    + '<option value="find">Kurum ağacında birim bulma</option><option value="details">Birim ayrıntılarını okuma</option></select>'
    + '@if (nextOrgGoal() === "details") {<ol><li>Kurum ağacından bir birim seçin.</li><li>Ayrıntı panelinde birimin adını, durumunu ve erişebildiğiniz işlemleri kontrol edin.</li><li>Yalnızca inceleme yapıyorsanız düzenleme veya pasife alma seçeneklerini kullanmayın.</li></ol>}'
    + '@else {<ol><li>Kurum listesinden çalışacağınız kurumu seçin.</li><li>Kurum ağacında arama alanına birim adının bir kısmını yazın.</li><li>Aradığınız birim pasifse, varsa “Pasif kayıtları göster” seçeneğini kontrol edin.</li></ol>}'
    + '<a routerLink="/nextorg">NextOrg’u aç</a></article>'
    + ' } @else { <p>Bu adreste henüz doğrulanmış bir eğitim yayımlanmadı.</p> } }'
})
export class LocalNextTeachModulesPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly lessonId = computed(() => this.params()?.get('lessonModuleId') ?? null);
  readonly nextOrgGoal = signal('find');
  readonly selectedName = computed(() => workspacePartModule(this.lessonId() ?? undefined)?.name ?? 'Modül');
}

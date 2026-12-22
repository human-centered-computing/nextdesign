import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkspaceDetailService } from '../../../../../src/app/nextdesign/services/workspace-detail.service';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  standalone: true,
  selector: 'nl-nextid-management',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (auth.hasPermission('nextlife.admin')) {
      <section aria-labelledby="nextid-management-title">
        <a routerLink="/nextid">← NextID genel bakış</a>
        <h1 id="nextid-management-title">NextID yönetimi</h1>
        <p [hidden]="!detail.detailed()">Bu ekran NextLife içindeki kimlik yönetimi alanıdır. Altyapı konsolunu açmaz.</p>
        <h2>Yönetim erişimi</h2>
        <p>Bu oturumun NextLife yönetim ekranına erişimi var. Bu, kimlik servisinin altyapı konsoluna yetki vermez.</p>
        <h2>Yönetim işlemleri</h2>
        <p>Kullanıcı ve güvenlik ayarlarını değiştiren işlemler bu yerel ekranda bağlı değil.</p>
      </section>
    }
  `,
  styles: [':host{display:block;padding:1rem}section{max-width:52rem}h1{margin-block:.75rem}'],
})
export class NextIdManagementComponent {
  readonly detail = inject(WorkspaceDetailService);
  readonly auth = inject(AuthService);
}

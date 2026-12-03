import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ModuleCatalogService } from '../../nextdesign/services/module-catalog.service';
import { AuthSessionService } from '../../nextdesign/services/auth-session.service';
import { TranslatePipe } from '../../nextdesign/pipes/t.pipe';
import { PageHeaderComponent } from '../../nextdesign/components/page-header.component';
import { StatusBadgeComponent } from '../../nextdesign/components/status-badge.component';

@Component({
  selector: 'nd-nextid-page',
  standalone: true,
  imports: [TranslatePipe, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <nd-page-header
      [centered]="true"
      [category]="'nav.section.identity' | t"
      title="NextID"
      [subtitle]="'nextid.subtitle' | t"
      maturity="prepared"
    >
      <div actions class="id-header-actions">
        @if (auth.authenticated()) {
          <nd-status-badge variant="success" [showDot]="true">
            {{ auth.username() }} · PKCE S256
          </nd-status-badge>
          <button type="button" class="nd-btn nd-btn--danger" (click)="auth.signOut()">
            {{ 'auth.signOut' | t }}
          </button>
        } @else {
          <button type="button" class="nd-btn nd-btn--primary" (click)="signIn()">
            {{ 'auth.signIn' | t }}
          </button>
        }
      </div>
    </nd-page-header>

    @if (!auth.authenticated()) {
      <section class="nd-card id-gate" role="status">
        <div>
          <h2>{{ 'auth.signedOutTitle' | t }}</h2>
          <p class="nd-muted" style="margin-top:6px">{{ 'auth.signedOutBody' | t }}</p>
        </div>
        <button type="button" class="nd-btn nd-btn--primary" (click)="signIn()">
          {{ 'auth.signIn' | t }}
        </button>
      </section>
    }

    <div class="id-grid">
      <section class="nd-card id-card">
        <h2>{{ 'nextid.sessionCard' | t }}</h2>
        <div class="id-meta">
          <div class="id-row">
            <span class="nd-label">{{ 'nextid.status' | t }}</span>
            <nd-status-badge [variant]="auth.authenticated() ? 'success' : 'warning'" [showDot]="true">
              {{ (auth.authenticated() ? 'status.active' : 'status.inactive') | t }}
            </nd-status-badge>
          </div>
          <div class="id-row">
            <span class="nd-label">{{ 'nextid.realm' | t }}</span>
            <code class="nd-mono">{{ auth.realm() }}</code>
          </div>
          <div class="id-row">
            <span class="nd-label">{{ 'nextid.client' | t }}</span>
            <code class="nd-mono">{{ auth.clientId() }}</code>
          </div>
          <div class="id-row">
            <span class="nd-label">{{ 'nextid.flow' | t }}</span>
            <code class="nd-mono">Authorization Code + PKCE (S256)</code>
          </div>
          <div class="id-row">
            <span class="nd-label">{{ 'nextid.mfa' | t }}</span>
            <span class="nd-badge nd-badge--info">{{ 'nextid.mfaValue' | t }}</span>
          </div>
          <div class="id-row">
            <span class="nd-label">OIDC Issuer</span>
            <code class="nd-mono" style="word-break:break-all">{{ catalog.identityIssuer() }}</code>
          </div>
        </div>
      </section>

      <section class="nd-card id-card">
        <h2>{{ 'role.switcherLabel' | t }}</h2>
        <p class="nd-muted">{{ 'home.registryDesc' | t }}</p>

        <div class="role-options">
          <button
            type="button"
            class="role-btn"
            [class.role-btn--active]="catalog.roleScope() === 'admin'"
            (click)="catalog.setRoleScope('admin')"
          >
            <strong>{{ 'role.admin' | t }}</strong>
            <span class="nd-badge nd-badge--primary">{{ catalog.roleModuleCount('admin') }}</span>
          </button>
          <button
            type="button"
            class="role-btn"
            [class.role-btn--active]="catalog.roleScope() === 'member'"
            (click)="catalog.setRoleScope('member')"
          >
            <strong>{{ 'role.member' | t }}</strong>
            <span class="nd-badge">{{ catalog.roleModuleCount('member') }}</span>
          </button>
          <button
            type="button"
            class="role-btn"
            [class.role-btn--active]="catalog.roleScope() === 'auditor'"
            (click)="catalog.setRoleScope('auditor')"
          >
            <strong>{{ 'role.auditor' | t }}</strong>
            <span class="nd-badge">{{ catalog.roleModuleCount('auditor') }}</span>
          </button>
        </div>

        <h3 class="subhead">{{ 'nextid.scopesTitle' | t }}</h3>
        <div class="scope-chips">
          @for (mod of catalog.navModules(); track mod.id) {
            <span class="nd-badge nd-mono">{{ mod.permission }}</span>
          }
        </div>
      </section>
    </div>

    <section class="nd-card native-card">
      <h2>{{ 'nextid.nativeTitle' | t }}</h2>
      <p class="nd-muted">{{ 'home.serviceLinksDesc' | t }}</p>
      <div class="native-actions">
        <a
          href="https://nextid.harran.edu.tr/realms/harranuniversity/account"
          target="_blank"
          rel="noopener noreferrer"
          class="nd-btn nd-btn--secondary"
        >
          {{ 'nextid.nativeAccount' | t }} ↗
        </a>
        <a
          href="https://nextid.harran.edu.tr/admin/master/console/#/harranuniversity"
          target="_blank"
          rel="noopener noreferrer"
          class="nd-btn nd-btn--soft"
        >
          {{ 'nextid.nativeAdmin' | t }} ↗
        </a>
      </div>
    </section>
  `,
  styles: `
    .id-header-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .id-gate {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 18px;
      border-color: var(--nd-warning-border);
      background: var(--nd-warning-bg);
    }
    .id-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
      gap: 18px;
      margin-bottom: 18px;
    }
    .id-card {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .id-card h2,
    .native-card h2 {
      font-size: 16.5px;
      font-weight: 700;
    }
    .id-meta {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .id-row {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }
    .role-options {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .role-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 14px;
      border-radius: var(--nd-radius-sm);
      border: 1px solid var(--nd-border-strong);
      background: var(--nd-surface);
      text-align: start;
      font-size: 13px;
    }
    .role-btn--active {
      border-color: var(--nd-primary);
      background: var(--nd-primary-soft);
      color: var(--nd-primary);
    }
    .subhead {
      font-size: 13px;
      color: var(--nd-text-secondary);
      margin-top: 4px;
    }
    .scope-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .native-card {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .native-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
  `
})
export class NextIdPageComponent {
  readonly catalog = inject(ModuleCatalogService);
  readonly auth = inject(AuthSessionService);
  private readonly router = inject(Router);

  signIn(): void {
    this.auth.signIn('/nextid');
    void this.router.navigateByUrl('/auth/callback');
  }
}


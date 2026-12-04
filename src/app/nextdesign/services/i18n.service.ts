import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthService } from '@platform/core/auth/auth.service';
import { APP_CONFIG } from '@platform/core/config/app-config';

export interface NextIdRuntimeAuthConfig { url?: string; realm?: string; clientId?: string; }

/** The shell and every application share the same validated NextID session. */
@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly auth = inject(AuthService);
  private readonly config = inject(APP_CONFIG);
  readonly authenticated = this.auth.isAuthenticated;
  readonly username = computed(() => this.auth.user()?.displayName ?? '');
  readonly authUrl = signal(this.config.auth.url);
  readonly realm = signal(this.config.auth.realm);
  readonly clientId = signal(this.config.auth.clientId);

  configureFromRuntime(_cfg?: NextIdRuntimeAuthConfig): void { /* Loaded before bootstrap. */ }
  signIn(returnPath = '/home'): void { void this.auth.login(returnPath); }
  signOut(): void { void this.auth.logout(); }
  consumeReturnPath(): string { return this.auth.consumeReturnUrl(); }
  hasPermission(permission?: string): boolean { return this.auth.isAuthenticated() && this.auth.hasPermission(permission); }
}

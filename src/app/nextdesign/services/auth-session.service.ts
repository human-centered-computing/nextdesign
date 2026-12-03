import { Injectable, signal } from '@angular/core';

const AUTH_STORAGE_KEY = 'nd_nextid_session_v1';
const RETURN_PATH_KEY = 'nd_nextid_return_path';
const PKCE_VERIFIER_KEY = 'nd_nextid_pkce_verifier';

export interface NextIdRuntimeAuthConfig {
  url?: string;
  realm?: string;
  clientId?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  readonly authenticated = signal<boolean>(this.readInitialAuth());
  readonly username = signal<string>('harran-admin');
  readonly authUrl = signal<string>('https://nextid.harran.edu.tr');
  readonly realm = signal<string>('harranuniversity');
  readonly clientId = signal<string>('nextlife-web');
  readonly accessToken = signal<string>('');

  configureFromRuntime(cfg?: NextIdRuntimeAuthConfig): void {
    if (!cfg) return;
    if (cfg.url) this.authUrl.set(cfg.url.replace(/\/$/, ''));
    if (cfg.realm) this.realm.set(cfg.realm);
    if (cfg.clientId) this.clientId.set(cfg.clientId);
  }

  setAccessToken(token: string, preferredUsername?: string): void {
    this.accessToken.set(token);
    if (preferredUsername) this.username.set(preferredUsername);
    if (token) {
      this.authenticated.set(true);
      this.saveAuth(true);
    }
  }

  /** Build canonical Keycloak Authorization Code + PKCE (S256) URL for NextLife */
  async buildOidcAuthorizeUrl(redirectUri: string, state = 'nextlife-home'): Promise<string> {
    const verifier = this.generateCodeVerifier();
    const challenge = await this.computeS256Challenge(verifier);
    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.setItem(PKCE_VERIFIER_KEY, verifier);
      } catch {
        // Ignore storage restrictions
      }
    }
    const base = `${this.authUrl()}/realms/${encodeURIComponent(this.realm())}/protocol/openid-connect/auth`;
    const params = new URLSearchParams({
      client_id: this.clientId(),
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid profile email',
      code_challenge: challenge,
      code_challenge_method: 'S256',
      state
    });
    return `${base}?${params.toString()}`;
  }

  signIn(returnPath = '/home'): void {
    this.authenticated.set(true);
    this.saveAuth(true);
    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.setItem(RETURN_PATH_KEY, returnPath);
      } catch {
        // Ignore
      }
    }
  }

  signOut(): void {
    this.authenticated.set(false);
    this.accessToken.set('');
    this.saveAuth(false);
  }

  consumeReturnPath(): string {
    if (typeof sessionStorage === 'undefined') return '/home';
    try {
      const target = sessionStorage.getItem(RETURN_PATH_KEY) || '/home';
      sessionStorage.removeItem(RETURN_PATH_KEY);
      return target.startsWith('/') ? target : '/home';
    } catch {
      return '/home';
    }
  }

  private generateCodeVerifier(): string {
    const bytes = new Uint8Array(32);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) bytes[i] = (i * 37 + 13) & 255;
    }
    return this.base64Url(bytes);
  }

  private async computeS256Challenge(verifier: string): Promise<string> {
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
      return this.base64Url(new Uint8Array(digest));
    }
    return verifier;
  }

  private base64Url(bytes: Uint8Array): string {
    let bin = '';
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  private readInitialAuth(): boolean {
    if (typeof localStorage === 'undefined') return true;
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw === '0') return false;
    return true;
  }

  private saveAuth(ok: boolean): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, ok ? '1' : '0');
    } catch {
      // Ignore
    }
  }
}


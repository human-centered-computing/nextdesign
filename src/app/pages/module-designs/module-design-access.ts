import { Injectable, computed, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';
import { APP_CONFIG } from '@platform/core/config/app-config';

export const MODULE_DESIGN_ROUTE = '/nextdesign/modul-tasarimlari';
export function isLocalPreviewIdentity(auth: { url: string; realm: string; clientId: string }): boolean {
  if (auth.realm !== 'nextlife' || auth.clientId !== 'nextlife-web') return false;
  try {
    const url = new URL(auth.url, 'http://nextlife.localhost');
    return ['http:', 'https:'].includes(url.protocol) && url.host === 'nextlife.localhost' &&
      !url.username && !url.password && !url.search && !url.hash && url.pathname.replace(/\/+$/, '') === '/id';
  } catch { return false; }
}

export function canOpenModuleDesigns(hostname: string, standalone: boolean, authenticated: boolean,
  realmRoles: readonly string[], localPreviewIdentity = false): boolean {
  if (hostname !== 'nextlife.localhost' || standalone || !authenticated) return false;
  // The isolated preview realm historically seeded this exact realm role as its only administrator.
  // Do not accept the normalized nextlife.admin alias computed for other roles, or grant module API permissions here.
  return realmRoles.includes('NEXTID_SUPERADMIN') || (localPreviewIdentity && realmRoles.includes('nextlife.admin'));
}

@Injectable({ providedIn: 'root' })
export class ModuleDesignAccess {
  private readonly auth = inject(AuthService);
  private readonly config = inject(APP_CONFIG);
  readonly allowed = computed(() => {
    if (window.location.hostname !== 'nextlife.localhost' || this.config.moduleId) return false;
    return canOpenModuleDesigns(window.location.hostname, false, this.auth.isAuthenticated(),
      this.auth.user()?.realmRoles ?? [], isLocalPreviewIdentity(this.config.auth));
  });
}

export const moduleDesignGuard: CanActivateFn = () => {
  const access = inject(ModuleDesignAccess), auth = inject(AuthService), router = inject(Router);
  if (window.location.hostname !== 'nextlife.localhost') return router.createUrlTree(['/home/403']);
  return auth.initialize().then(() => access.allowed() || router.createUrlTree(['/home/403']),
    () => router.createUrlTree(['/home/403']));
};

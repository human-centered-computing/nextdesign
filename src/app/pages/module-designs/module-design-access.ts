import { Injectable, computed, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@platform/core/auth/auth.service';

export const MODULE_DESIGN_ROUTE = '/nextdesign/modul-tasarimlari';
export function canOpenModuleDesigns(hostname: string, standalone: boolean, authenticated: boolean, realmRoles: readonly string[]): boolean {
  return hostname === 'nextlife.localhost' && !standalone && authenticated && realmRoles.includes('NEXTID_SUPERADMIN');
}

@Injectable({ providedIn: 'root' })
export class ModuleDesignAccess {
  private readonly auth = inject(AuthService);
  readonly allowed = computed(() => canOpenModuleDesigns(
    window.location.hostname,
    Boolean((window as Window & { nextLifeConfig?: { moduleId?: string } }).nextLifeConfig?.moduleId),
    this.auth.isAuthenticated(),
    this.auth.user()?.realmRoles ?? [],
  ));
}

export const moduleDesignGuard: CanActivateFn = () => {
  const access = inject(ModuleDesignAccess), auth = inject(AuthService), router = inject(Router);
  if (window.location.hostname !== 'nextlife.localhost') return router.createUrlTree(['/home/403']);
  return auth.initialize().then(() => access.allowed() || router.createUrlTree(['/home/403']),
    () => router.createUrlTree(['/home/403']));
};

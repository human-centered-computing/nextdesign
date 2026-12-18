import type { ActivatedRouteSnapshot, Route } from '@angular/router';
import { lookupR18Design, type DesignCopy } from '../../pages/home/r18-design-atlas.data';

export interface ModuleGuide {
  readonly module: string;
  readonly language: 'en' | 'tr';
  readonly text: DesignCopy;
}

/** Match only route configurations deliberately marked by the concrete-page registry. */
export function r18ModuleGuideRoute(route: Route, module: string): Route {
  return { ...route, data: { ...route.data, r18ModuleGuide: module } };
}

export function activeR18ModuleGuide(
  root: ActivatedRouteSnapshot | undefined, authenticated: boolean,
  hasPermission: (permission?: string) => boolean, locale: string,
): ModuleGuide | undefined {
  if (!authenticated || !root) return undefined;
  let current = root;
  while (current.firstChild) current = current.firstChild;
  // Use the actual activated route configuration, never a URL segment, a
  // catalog item, or inherited data from a parent route.
  const config = current.routeConfig;
  const marker = config?.data?.['r18ModuleGuide'];
  const permission = config?.data?.['permission'];
  if (typeof marker !== 'string' || !hasPermission(permission)) return undefined;
  const record = lookupR18Design(marker);
  if (!record || record.name !== marker) return undefined;
  const language = locale === 'tr' ? 'tr' : 'en';
  return { module: record.name, language, text: record[language] };
}

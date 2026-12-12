import { InjectionToken } from '@angular/core';

/** Runtime support fixtures are never enabled in Default or institution deployments. */
export const LOCAL_TEST_SUPPORT = new InjectionToken<boolean>('Local synthetic NextSupport test', { factory: () => false });

export function requestsLocalTestSupport(runtime: unknown): boolean {
  return !!runtime && typeof runtime === 'object' &&
    (runtime as { deploymentMode?: unknown }).deploymentMode === 'local-test-support';
}

export function usesLocalTestSupportRoutes(runtime: unknown, hostname: string): boolean {
  if (!requestsLocalTestSupport(runtime) || !/^nextlife(?:\.[a-z0-9-]+)+\.test$/.test(hostname)) return false;
  const config = runtime as { deploymentMode?: unknown; moduleId?: unknown };
  return config.deploymentMode === 'local-test-support' && !config.moduleId;
}

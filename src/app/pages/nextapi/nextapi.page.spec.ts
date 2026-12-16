import { describe, expect, it, vi } from 'vitest';
import { isProbeAllowed, NEXTAPI_PROBE_PATHS, probeNextApi } from './nextapi.page';
import { NEXTAPI_CATALOG } from './nextapi.catalog';

describe('NextAPI local read-only policy', () => {
 it('only allows the exact documented loopback probe paths', () => {
  expect(NEXTAPI_CATALOG.length).toBeGreaterThan(20);
  for (const path of NEXTAPI_PROBE_PATHS) {
    expect(isProbeAllowed('nextlife.localhost', path)).toBe(true);
    expect(isProbeAllowed('nextlife.harran.edu.tr', path)).toBe(false);
    expect(isProbeAllowed('localhost', path)).toBe(false);
  }
  expect(isProbeAllowed('nextlife.localhost', '/api/nextai/gateway/v1/providers/model/generate')).toBe(false);
  expect(isProbeAllowed('nextlife.localhost', '/api/nextshield/health?query=unsafe')).toBe(false);
 });
 it('never forwards credentials, body or redirects and reports HTTP status', async () => {
  const cancel = vi.fn().mockResolvedValue(undefined);
  const request = vi.fn().mockResolvedValue({ status: 401, body: { cancel } });
  expect(await probeNextApi('nextlife.localhost','/api/nextai/health',request)).toBe(401);
  expect(request).toHaveBeenCalledWith('/api/nextai/health', expect.objectContaining({
   credentials: 'omit', method: 'GET', redirect: 'manual'
  }));
  expect(request.mock.calls[0][1]).not.toHaveProperty('body');
  expect(cancel).toHaveBeenCalledOnce();
  await expect(probeNextApi('nextlife.localhost','/api/nextshield/mask',request)).rejects.toThrow();
  expect(request).toHaveBeenCalledOnce();
 });
});

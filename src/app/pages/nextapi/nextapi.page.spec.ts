import { describe, expect, it, vi } from 'vitest';
import { routes } from '../../app.routes';
import { allowNextApiHost, readNextApiProbe, publicSampleText, checkCatalogApi } from './nextapi.page';
import { NEXTAPI_CATALOG } from './nextapi.catalog';

describe('NextAPI local NextLife integration', () => {
  it('restricts the exact product route to the authenticated admin shell and local guard', () => {
    const shell = routes.find(r => r.children);
    const route = shell?.children?.find(r => r.path === 'nextapi');
    expect(shell?.canActivate?.length).toBeGreaterThan(0);
    expect(shell?.canActivateChild?.length).toBeGreaterThan(0);
    expect(route?.data?.['permission']).toBe('nextlife.admin');
    expect(route?.canActivate?.length).toBe(1);
    expect(shell?.children?.find(r => r.path === 'nextapi/:module')?.data?.['permission']).toBe('nextlife.admin');
    expect(allowNextApiHost('nextlife.localhost')).toBe(true);
    expect(allowNextApiHost('nextlife.harran.edu.tr')).toBe(false);
  });
  it('probes only exact same-origin paths with GET, no credentials and manual redirect handling', async () => {
    const cancel = vi.fn().mockResolvedValue(undefined);
    const request = vi.fn().mockResolvedValue({status:401,body:{cancel}});
    const result = await readNextApiProbe('providers', request);
    expect(request).toHaveBeenCalledWith('/api/nextai/gateway/v1/providers', expect.objectContaining({
      method:'GET', credentials:'omit', redirect:'manual'}));
    expect(request.mock.calls[0][1].body).toBeUndefined();
    expect(cancel).toHaveBeenCalledOnce();
    expect(result.status).toBe(401);
    expect(result.outcome).toBe('auth');
    await expect(readNextApiProbe('constructor' as never, request)).rejects.toThrow();
    expect(request).toHaveBeenCalledOnce();
  });
  it('accepts bounded editable synthetic text without carrying protected classifications', () => {
    expect(publicSampleText('  7 + 5  ')).toBe('7 + 5');
    expect(publicSampleText('x'.repeat(501))).toBeNull();
    expect(publicSampleText('  ')).toBeNull();
  });
  it('indexes 38 catalog modules without importing workstation evidence', () => {
    expect(NEXTAPI_CATALOG).toHaveLength(38);
    const operations = NEXTAPI_CATALOG.flatMap(m => m.operations);
    expect(new Set(operations.map(op=>op.id)).size).toBe(24);
    expect(operations).toHaveLength(24);
  });
  it('dispatches only fixed reads, never model generation or Java-lab requests', async () => {
    const read = vi.fn().mockResolvedValue({status:200});
    expect((await checkCatalogApi('support-observed', read)).status).toBe(200);
    expect(read).toHaveBeenCalledWith('/api/nextsupport/health',
      expect.objectContaining({method:'GET',credentials:'omit',redirect:'manual'}));
    for (const id of ['ai-generate','shield-java-mask','shield-java-health','shield-portal-mask','shield-portal-restore','https://example.invalid/']) {
      await expect(checkCatalogApi(id, read)).rejects.toThrow();
    }
    expect(read).toHaveBeenCalledOnce();
  });
  it('does not show an HTTP 200 HTML fallback as an online service', async () => {
    const reply = (contentType: string) => vi.fn().mockResolvedValue({status:200,headers:{get:()=>contentType}});
    expect((await checkCatalogApi('shield-observed',reply('text/html'))).healthy).toBe(false);
    expect((await checkCatalogApi('shield-observed',reply('application/json; charset=utf-8'))).healthy).toBe(true);
  });
});

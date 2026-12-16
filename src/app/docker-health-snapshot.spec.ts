import { describe, expect, it } from 'vitest';
import { readDockerSnapshot } from './nextdesign/services/nextlife-portal-api.service';
describe('local Docker status projection', () => {
  const checkedAt='2026-12-16T00:00:00Z';
  const now=Date.parse(checkedAt);
  const payload={verified:true,source:'local-docker',checkedAt,
    states:{nextai:'running',nextshield:'not-installed',nextvote:'stopped',nextrole:'unknown'}};
  it('separates running, stopped, missing and unknown without interpreting absence',()=>{
    const result=readDockerSnapshot(payload,now);
    expect([...result!.ids]).toEqual(['nextai']);
    expect(result!.docker?.['nextvote']).toBe('stopped');
    expect(result!.docker?.['nextagora']).toBeUndefined();
  });
  it('rejects stale, unavailable or malformed projections',()=>{
    expect(readDockerSnapshot(payload,now+26_000)).toBeNull();
    expect(readDockerSnapshot({...payload,verified:false},now)).toBeNull();
    expect(readDockerSnapshot({...payload,states:{nextai:'garbage'}},now)).toBeNull();
  });
});

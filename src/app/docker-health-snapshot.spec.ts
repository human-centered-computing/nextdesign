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
  it('keeps isolated pilot status separate from active production module IDs', () => {
    const result = readDockerSnapshot({...payload, pilots:{nexthuman:1,nextledger:4,nextai:3}},now);
    expect(result?.pilots).toEqual({nexthuman:1,nextledger:4});
    expect(result?.ids.has('nexthuman')).toBe(false);
    expect(result?.ids.has('nextledger')).toBe(false);
    expect(readDockerSnapshot({...payload,pilots:{nexthuman:2,nextledger:-1}},now)?.pilots).toEqual({});
  });
  it('rejects stale, unavailable or malformed projections',()=>{
    expect(readDockerSnapshot(payload,now+26_000)).toBeNull();
    expect(readDockerSnapshot({...payload,verified:false},now)).toBeNull();
    expect(readDockerSnapshot({...payload,states:{nextai:'garbage'}},now)).toBeNull();
  });
});

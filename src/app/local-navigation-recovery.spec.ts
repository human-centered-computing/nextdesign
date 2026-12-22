import { describe, expect, it } from 'vitest';
import { localChunkRecovery } from './local-navigation-recovery';

describe('local NextLife navigation recovery',()=>{
  const origin='http://nextlife.localhost';
  const stale=new TypeError('Failed to fetch dynamically imported module: http://nextlife.localhost/chunk-OLD.js');
  const storage=()=>{
    let current: string | null = null;
    return { getItem:()=>current, setItem:(_key:string,value:string)=>{current=value;} };
  };
  it('recovers the selected local route once, then suppresses a loop',()=>{
    const s=storage();
    expect(localChunkRecovery(stale,'/nextsetup',origin,s,1000)).toBe(origin+'/nextsetup');
    expect(localChunkRecovery(stale,'/nextsetup',origin,s,1300)).toBeNull();
    expect(localChunkRecovery(stale,'/nextsetup?view=directory',origin,s,62000)).toBe(origin+'/nextsetup?view=directory');
  });
  it('does not reload for authorization issues, external targets or servers',()=>{
    expect(localChunkRecovery(new Error('403 Forbidden'),'/nextsetup',origin,storage())).toBeNull();
    expect(localChunkRecovery(stale,'//example.invalid/path',origin,storage())).toBeNull();
    expect(localChunkRecovery(stale,'/nextsetup','https://nextlife.harran.edu.tr',storage())).toBeNull();
    expect(localChunkRecovery(stale,'/auth/callback',origin,storage())).toBeNull();
  });
  it('does not reload if the loop guard cannot be stored',()=>{
    expect(localChunkRecovery(stale,'/nextsetup',origin,{getItem:()=>null,setItem:()=>{throw new Error('blocked');}})).toBeNull();
  });
});

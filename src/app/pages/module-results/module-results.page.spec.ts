import { describe, expect, it } from 'vitest';
import { readModuleResults } from './module-results.page';
const base = {moduleId:'nextvoice',availability:'AVAILABLE',independentlyVerified:false,evidenceLevel:'SELF_REPORTED_USEFULNESS',baseline:null,expectedBenefit:null,observedChange:null,items:[]};
describe('module result boundaries',()=>{
 it('rejects records from another module',()=>{expect(readModuleResults(base,'nextai')).toBeNull();});
 it('keeps self reports distinct from verified impact',()=>{
  expect(readModuleResults(base,'nextvoice')).toEqual(base);
  expect(readModuleResults({...base,independentlyVerified:true},'nextvoice')).toBeNull();
 });
 it('does not show another data stream for an unconnected module',()=>{
  const unconnected={...base,moduleId:'nextai',availability:'NOT_CONNECTED',evidenceLevel:'NOT_ASSESSED'};
  expect(readModuleResults(unconnected,'nextai')?.availability).toBe('NOT_CONNECTED');
  expect(readModuleResults({...unconnected,items:[{id:'other-stream'}]},'nextai')).toBeNull();
 });
 it('rejects malformed assessments instead of presenting a score',()=>{
  const row={id:'assessment-1',rating_status:'RESPONDED',score:8,answered_at:'2026-12-04T10:00:00Z',invited_at:null};
  expect(readModuleResults({...base,items:[row]},'nextvoice')?.items).toHaveLength(1);
  expect(readModuleResults({...base,items:[{...row,score:11}]},'nextvoice')).toBeNull();
  expect(readModuleResults({...base,items:[{...row,answered_at:'invalid'}]},'nextvoice')).toBeNull();
 });
});

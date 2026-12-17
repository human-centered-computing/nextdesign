import { describe, expect, it } from 'vitest';
import { roadmapAnalysisFailure, verifiedRoadmapReferences } from './roadmap-analysis-references.component';

const approved = {
  taskId:'TASK-1', referenceId:'nd-analysis-'+'a'.repeat(64),stage:'ANALYSIS',status:'APPROVED',
  module:'NextDeveloper',recordedAt:'2026-12-16T02:00:00Z',decidedAt:'2026-12-16T03:00:00Z',
  content:'synthetic private text'
};
describe('authorized NextRoadmap analysis display',()=>{
  it('recognizes normalized authorization failures without trusting their details',()=>{
    expect(roadmapAnalysisFailure({status:401,title:'Sign in'})).toBe('auth');
    expect(roadmapAnalysisFailure({status:403,title:'Forbidden'})).toBe('auth');
    expect(roadmapAnalysisFailure({status:503})).toBe('unavailable');
    expect(roadmapAnalysisFailure({status:'403'})).toBe('unavailable');
    expect(roadmapAnalysisFailure(null)).toBe('unavailable');
  });
  it('keeps only one approved reference and does not pass extra fields to the UI',()=>{
    const rows=verifiedRoadmapReferences([approved,approved,{...approved,status:'PENDING'},
      {...approved,module:'<untrusted>'},{...approved,taskId:'../untrusted'}]);
    expect(rows).toHaveLength(1);
    expect(rows?.[0]).toEqual({
      taskId:approved.taskId,referenceId:approved.referenceId,stage:'ANALYSIS',status:'APPROVED',
      module:'NextDeveloper',decidedAt:approved.decidedAt
    });
  });
  it('distinguishes no visible approvals from a malformed or oversized response',()=>{
    expect(verifiedRoadmapReferences([])).toEqual([]);
    expect(verifiedRoadmapReferences({rows:[]})).toBeNull();
    expect(verifiedRoadmapReferences(Array(51).fill(approved))).toBeNull();
  });
});

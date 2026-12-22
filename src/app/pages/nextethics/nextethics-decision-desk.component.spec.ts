import { describe, expect, it } from 'vitest';
import { ethicsDeskDraft } from './nextethics-decision-desk.component';

describe('NextEthics decision desk', () => {
  const draft={policyId:'HCC-ID-001',policyVersion:1,releaseLabel:'1.0',revision:1,
    releaseStatus:'CURRENT_DRAFT',status:'DRAFT',enforcementEnabled:false,scope:{coverage:'GLOBAL'}};

  it('shows the global current 1.0 draft with its review revision', () => {
    expect(ethicsDeskDraft(draft)).toEqual({id:'HCC-ID-001',version:'1.0',revision:1});
    expect(ethicsDeskDraft({...draft,revision:2})?.version).toBe('1.0');
  });

  it('cannot represent enabled enforcement or an institution-specific policy as the draft', () => {
    expect(ethicsDeskDraft({...draft,enforcementEnabled:true})).toBeNull();
    expect(ethicsDeskDraft({...draft,status:'EFFECTIVE'})).toBeNull();
    expect(ethicsDeskDraft({...draft,scope:{coverage:'INSTITUTION'}})).toBeNull();
    expect(ethicsDeskDraft(null)).toBeNull();
  });
});

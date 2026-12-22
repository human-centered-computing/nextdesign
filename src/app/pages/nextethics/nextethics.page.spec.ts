import { ethicsSection, privacyChecks } from './nextethics.page';
describe('NextEthics technical observations',()=>{
 it('does not invent passing controls when the source is missing or malformed',()=>{expect(privacyChecks(null)).toBeNull();expect(privacyChecks({privacy:{externalMasking:'MANDATORY'}})).toBeNull();});
 it('reports mismatched policy rather than treating metadata as a Council approval',()=>{const value={privacy:{externalMasking:'OPTIONAL',onShieldFailure:'ALLOW',confidential:'ANY',restricted:'ALLOW',restoration:'EXTERNAL',localMaskingEnabled:false}};const checks=privacyChecks(value);expect(checks).toHaveLength(5);expect(checks?.every(c=>!c.ok)).toBe(true);});
});

describe('NextEthics submenus',()=>{
 it('uses a clean overview and preserves the existing decision desk link',()=>{
  expect(ethicsSection(null,false)).toBe('overview');
  expect(ethicsSection('ethics-decision-heading',true)).toBe('desk');
  expect(ethicsSection('ethics-rules-heading',true)).toBe('rules');
  expect(ethicsSection('__proto__',false)).toBe('overview');
 });
 it('never exposes technical controls in the directory-only route',()=>{
  expect(ethicsSection('ethics-controls-heading',false)).toBe('controls');
  expect(ethicsSection('ethics-controls-heading',true)).toBe('overview');
 });
});

import { privacyChecks } from './nextethics.page';
describe('NextEthics technical observations',()=>{
 it('does not invent passing controls when the source is missing or malformed',()=>{expect(privacyChecks(null)).toBeNull();expect(privacyChecks({privacy:{externalMasking:'MANDATORY'}})).toBeNull();});
 it('reports mismatched policy rather than treating metadata as a Council approval',()=>{const value={privacy:{externalMasking:'OPTIONAL',onShieldFailure:'ALLOW',confidential:'ANY',restricted:'ALLOW',restoration:'EXTERNAL',localMaskingEnabled:false}};const checks=privacyChecks(value);expect(checks).toHaveLength(5);expect(checks?.every(c=>!c.ok)).toBe(true);});
});

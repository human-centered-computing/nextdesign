const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const {runInNewContext} = require('node:vm');
const finish = {};
runInNewContext(ts.transpileModule(readFileSync('src/app/nextdesign/services/topbar-finish.ts','utf8'),
  {compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports:finish});

test('separate style defaults preserve visible light and dark glass and opaque flat surfaces', () => {
  assert.equal(finish.effectiveTopbarOpacity('glass',{},false),62);
  assert.equal(finish.effectiveTopbarOpacity('glass',{},true),72);
  assert.equal(finish.effectiveTopbarOpacity('solid',{},false),100);
  assert.equal(finish.effectiveTopbarOpacity('tinted',{},false),100);
});

test('only valid numeric style preferences survive import, with independent tone and opacity', () => {
  const opacity = finish.cleanTopbarOpacity({glass:45,solid:87.4,tinted:Infinity,unknown:95});
  assert.deepEqual({...opacity},{glass:62,solid:87});
  assert.deepEqual({...finish.cleanTopbarTone({glass:25,solid:-3,tinted:101})},{solid:0,tinted:100});
  assert.deepEqual({...finish.cleanTopbarOpacity([])},{});
  assert.deepEqual({...finish.cleanTopbarTone({solid:'70'})},{});
  assert.equal(finish.effectiveTopbarOpacity('glass',opacity,true),72);
  assert.equal(finish.effectiveTopbarOpacity('solid',opacity,true),87);
});

test('the geometry panel reset includes both finish preferences', () => {
  assert.match(readFileSync('src/app/nextdesign/services/design-panel-reset.ts','utf8'),
    /geometry:\s*\[[^\]]*'topbarStyle','topbarOpacity','topbarTone'/);
});

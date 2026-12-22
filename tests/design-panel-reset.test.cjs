const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const {runInNewContext} = require('node:vm');
const exportsObject = {};
runInNewContext(ts.transpileModule(
  readFileSync('src/app/nextdesign/services/design-panel-reset.ts', 'utf8'),
  {compilerOptions:{module:ts.ModuleKind.CommonJS}}
).outputText, {exports:exportsObject});
const { DESIGN_PANEL_FIELDS, designPanelPatch } = exportsObject;
test('appearance reset restores saved empty colors without touching layout or typography', () => {
  const initial = {brand:'nextlife', mode:'light', customBg:'', customSurface:'', sidebarPosition:'start', fontSizePx:14};
  const live = {...initial, brand:'custom', mode:'dark', customBg:'#ffffff', sidebarPosition:'end', fontSizePx:17};
  const restored = {...live, ...designPanelPatch(initial, DESIGN_PANEL_FIELDS.appearance)};
  assert.equal(restored.customBg, '');
  assert.equal(restored.mode, 'light');
  assert.equal(restored.sidebarPosition, 'end');
  assert.equal(restored.fontSizePx, 17);
});
test('settings panels have distinct reset scopes', () => {
  const keys = Object.values(DESIGN_PANEL_FIELDS).flat();
  assert.equal(keys.length, new Set(keys).size);
  assert.equal(keys.includes('panelSides'), false);
  assert.equal(keys.includes('workspaceLayout'), false);
});

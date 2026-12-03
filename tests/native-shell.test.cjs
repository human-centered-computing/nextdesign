const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { JSDOM } = require('jsdom');
const source=readFileSync('public/assets/nextdesign/native-shell.js','utf8');
for(const module of ['nextdeveloper','nextcontribution','nextledger']) {
  test(`${module} adopts the shared shell without replacing application forms or IDs`,()=>{
    const html=readFileSync(`native/${module}/public/index.html`,'utf8');
    const dom=new JSDOM(html,{url:`https://nextlife.example/${module}/`,runScripts:'outside-only'});dom.window.matchMedia=()=>({matches:false});
    const nodes=[...dom.window.document.querySelectorAll('[id],form')];
    dom.window.eval(source);
    assert.ok(dom.window.document.querySelector('.nd-native-shell > .nd-sidebar'));
    assert.ok(dom.window.document.querySelector('.nd-workspace > .nd-topbar'));
    assert.ok(dom.window.document.querySelector('.nd-workspace > .nd-main'));
    for(const node of nodes)assert.ok(node.isConnected,`preserved node ${node.id}`);
    assert.equal(dom.window.document.querySelectorAll('#sidebar-toggle').length,1);
    dom.window.eval(source);assert.equal(dom.window.document.querySelectorAll('.nd-native-filter').length,1);
    dom.window.close();
  });
}
test('shared native menu supports desktop collapse and mobile Escape dismissal',()=>{
  const dom=new JSDOM(readFileSync('native/nextdeveloper/public/index.html','utf8'),{url:'https://nextlife.example/nextdeveloper/',runScripts:'outside-only'});
  let mobile=false;dom.window.matchMedia=()=>({matches:mobile});dom.window.eval(source);
  const doc=dom.window.document,shell=doc.querySelector('.nd-native-shell');
  doc.querySelector('#sidebar-toggle').click();assert.ok(shell.classList.contains('nd-shell--collapsed'));
  mobile=true;doc.querySelector('.nd-native-mobile-toggle').click();assert.ok(shell.classList.contains('nd-shell--mobile-open'));
  doc.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape'}));assert.equal(shell.classList.contains('nd-shell--mobile-open'),false);
  dom.window.close();
});

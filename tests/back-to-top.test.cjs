const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');
const { JSDOM } = require('jsdom');
const script = readFileSync('public/assets/nextdesign/back-to-top.js','utf8');

function fixture(markup, native) {
  const dom = new JSDOM('<html lang="tr"><head></head><body>'+markup+'</body></html>',
    { url:'http://nextlife.localhost/home', runScripts:'outside-only' });
  const w = dom.window, d = w.document;
  Object.defineProperty(d, 'currentScript', { value:{src:'http://nextlife.localhost/assets/nextdesign/back-to-top.js'} });
  Object.defineProperty(d, 'scrollingElement', { value:d.documentElement });
  w.requestAnimationFrame = callback => (callback(), 1);
  w.matchMedia = () => ({matches:true});
  const calls = [];
  w.scrollTo = opts => { calls.push(opts); d.documentElement.scrollTop = opts.top; };
  if (native) {
    const node=d.querySelector('main');
    Object.defineProperty(node,'scrollHeight',{value:1200});
    Object.defineProperty(node,'clientHeight',{value:450});
    node.scrollTo=opts=>{calls.push(opts);node.scrollTop=opts.top;};
  }
  w.eval(script);
  return {w,d,calls,button:d.querySelector('.nd-back-to-top')};
}
test('portal: reveal below fold, return document to top and restore reading focus', () => {
  const {w,d,calls,button}=fixture('<main id="nd-main-content"><h1>NextLife</h1></main>');
  assert.equal(button.hidden,true);
  assert.equal(button.getAttribute('aria-label'),'Yukarı çık');
  d.documentElement.scrollTop=400;
  w.dispatchEvent(new w.Event('scroll'));
  assert.equal(button.hidden,false);
  button.click();
  assert.equal(d.documentElement.scrollTop,0);
  assert.equal(calls[0].behavior,'instant');
  assert.equal(d.activeElement,d.querySelector('h1'));
  w.dispatchEvent(new w.Event('scroll'));
  assert.equal(button.hidden,true);
  w.eval(script);
  assert.equal(d.querySelectorAll('.nd-back-to-top').length,1);
  w.close();
});
test('native shared shell: scroll its independent primary content instead of a side panel', () => {
  const {w,d,calls,button}=fixture('<div class="nd-native-shell"><main style="overflow-y:auto" class="nd-main"><h1>NextLedger</h1></main><aside></aside></div>',true);
  const main=d.querySelector('main');
  main.scrollTop=350;
  main.dispatchEvent(new w.Event('scroll'));
  assert.equal(button.hidden,false);
  button.click();
  assert.equal(main.scrollTop,0);
  assert.equal(calls.length,1);
  assert.equal(d.activeElement,d.querySelector('h1'));
  w.close();
});

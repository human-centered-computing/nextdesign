const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { JSDOM } = require('jsdom');
const source = readFileSync('public/assets/nextdesign/native-theme.js', 'utf8');
async function render(fetch, preferences) {
  const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', {url:'https://nextlife.example/nextdeveloper/',runScripts:'outside-only'});
  dom.window.fetch=fetch;
  if(preferences)dom.window.localStorage.setItem('nd_theme_preferences_v3',JSON.stringify(preferences));
  dom.window.eval(source); await new Promise(resolve=>setImmediate(resolve));
  return dom;
}
test('native screens retain their bundled full design when the provider is offline', async()=>{
  const dom=await render(()=>Promise.reject(new Error('offline')));
  assert.equal(new URL(dom.window.document.querySelector('link').href).pathname,'/nextdeveloper/assets/nextdesign/native-shell.css');assert.equal(dom.window.document.querySelector('link[rel="icon"]').getAttribute('href'),'/assets/logos/nextlife-mark.svg');dom.window.close();
});
test('remote manifests cannot add unrelated properties, external URLs or style markup',async()=>{
  const dom=await render(async()=>({ok:true,json:async()=>({provider:'nextdesign',cssVariables:{'--nd-primary':'#123456','--other-property':'red','--nd-url':'url(https://invalid.example)','--nd-injection':'red;}body{display:none}'}})}));
  assert.equal([...dom.window.document.querySelectorAll('style')].at(-1).textContent,':root {--nd-primary:#123456}');dom.window.close();
});
test('all native apps reuse personal contrast, brand and density settings with bounded sizes',async()=>{
  const dom=await render(()=>Promise.reject(new Error('offline')),{mode:'high-contrast',brand:'cobalt',density:'compact',sidebarWidthPx:10000,fontSizePx:0,customBg:'url(https://invalid.example)'});
  const root=dom.window.document.documentElement;
  assert.equal(root.dataset.ndMode,'high-contrast');assert.equal(root.dataset.ndBrand,'cobalt');assert.equal(root.dataset.ndDensity,'compact');
  assert.equal(root.style.getPropertyValue('--nd-sidebar-w'),'360px');assert.equal(root.style.getPropertyValue('--nd-font-size-base'),'12px');assert.equal(root.style.getPropertyValue('--nd-bg'),'');dom.window.close();
});

test('native applications share the chosen topbar finish, opacity and tone',async()=>{
  const dom=await render(()=>Promise.reject(new Error('offline')),{mode:'light',topbarStyle:'tinted',
    topbarOpacity:{glass:66,tinted:79},topbarTone:{tinted:35}});
  const w=dom.window, root=w.document.documentElement;
  assert.equal(root.dataset.ndTopbarStyle,'tinted');
  assert.equal(root.style.getPropertyValue('--bar-opacity'),'79%');
  assert.equal(root.style.getPropertyValue('--bar-tone'),'35');
  w.localStorage.setItem('nd_theme_preferences_v3',JSON.stringify({mode:'dark',topbarStyle:'glass',
    topbarOpacity:{glass:66},topbarTone:{glass:55}}));
  w.dispatchEvent(new w.StorageEvent('storage',{key:'nd_theme_preferences_v3'}));
  assert.equal(root.dataset.ndTopbarStyle,'glass');
  assert.equal(root.style.getPropertyValue('--bar-opacity'),'72%');
  assert.equal(root.style.getPropertyValue('--bar-tone'),'50');
  dom.window.close();
});

test('native module footer uses a same-origin module-scoped contributions route', async()=>{
  const dom=await render(()=>Promise.reject(new Error('offline')));
  const link=dom.window.document.querySelector('footer [data-nd-module-contributions]');
  assert.equal(link?.getAttribute('href'), '/module-contributions/nextdeveloper');
  assert.equal(dom.window.document.querySelector('footer [data-nd-module-results]')?.getAttribute('href'),'/module-results/nextdeveloper');
  assert.equal(dom.window.document.querySelectorAll('[data-nd-module-contributions]').length,1);
  dom.window.close();
});

test('NextCode keeps its native footer while receiving the shared NextLife footer',async()=>{
  const dom=new JSDOM('<!doctype html><html lang="tr"><head></head><body><aside id="nd-code-sidebar"><footer class="nd-code-sidebar-footer">NextCode</footer></aside><main>Repositories</main><footer id="forgejo-original"><a href="/licenses">Licenses</a></footer></body></html>',{url:'https://nextlife.example/nextcode/',runScripts:'outside-only'});
  const w=dom.window;w.fetch=()=>Promise.reject(new Error('offline'));w.eval(source);await new Promise(resolve=>setTimeout(resolve,0));
  const doc=w.document,original=doc.querySelector('#forgejo-original'),footer=doc.querySelector('.nd-footer--standard');assert.ok(original&&footer);assert.equal(footer.previousElementSibling,original);assert.equal(footer.closest('aside'),null);
  assert.ok(original.querySelector('a[href="/licenses"]'));assert.equal(doc.querySelector('link[rel="icon"]').getAttribute('href'),'/assets/logos/nextlife-mark.svg');assert.equal(footer.querySelector('.nd-footer__logo').getAttribute('src'),'/assets/logos/nextlife-mark.svg');
  assert.equal(footer.querySelector('.nd-footer__field').textContent,'İnsan Merkezli Bilişim');
  assert.equal(footer.querySelector('[data-nd-module-contributions]').getAttribute('href'),'/module-contributions/nextcode');
  assert.equal(footer.querySelector('[data-nd-module-results]').getAttribute('href'),'/module-results/nextcode');
  assert.equal(footer.querySelector('[data-nextsupport-online]').getAttribute('href'),'https://nextlife.harran.edu.tr/nextsupport?help=new&module=nextcode');
  assert.equal(footer.querySelector('[data-nd-footer-i="docs"]').closest('a').getAttribute('href'),'https://nextlife.harran.edu.tr/nextsupport/nextcode');
  assert.equal(footer.querySelector('[data-nd-footer-i="humanImpact"]').textContent,'İnsana Etkisi');
  assert.equal(footer.querySelectorAll('.nd-footer__ecosystem a').length,3);
  assert.equal(footer.querySelectorAll('.nd-footer__resources a').length,5);
  for(const url of ['https://github.com/human-centered-computing/nextagora','https://human-centered-computing.github.io/human-centered-universe'])assert.equal(footer.querySelector('.nd-footer__ecosystem a[href="'+url+'"]').target,'_blank');
  assert.equal(doc.querySelectorAll('[data-nd-module-contributions]').length,1);
  assert.match(footer.textContent,/2027/);assert.match(footer.textContent,/Murat Delen/);
  w.document.documentElement.lang='ar';await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(footer.querySelector('.nd-footer__field').textContent,'الحوسبة المتمحورة حول الإنسان');
  assert.equal(footer.querySelector('[data-nd-footer-i="humanImpact"]').textContent,'الأثر على الإنسان');
  dom.window.close();
});

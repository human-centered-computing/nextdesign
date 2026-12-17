const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { JSDOM } = require('jsdom');
const source=readFileSync('public/assets/nextdesign/native-shell.js','utf8');
const themeSource=readFileSync('public/assets/nextdesign/native-theme.js','utf8');
for(const module of ['nextdeveloper','nextcontribution','nextledger']) {
  test(`${module} adopts the shared shell without replacing application forms or IDs`,()=>{
    const html=readFileSync(`native/${module}/public/index.html`,'utf8');
    const dom=new JSDOM(html,{url:`https://nextlife.example/${module}/`,runScripts:'outside-only'});dom.window.matchMedia=()=>({matches:false});
    const nodes=[...dom.window.document.querySelectorAll('[id],form')];
    dom.window.eval(source);
    assert.ok(dom.window.document.querySelector('.nd-native-shell > .nd-sidebar'));
    assert.ok(dom.window.document.querySelector('.nd-workspace > .nd-topbar.nd-topbar--centered'));
    assert.ok(dom.window.document.querySelector('.nd-topbar__center .nd-center-logo'));
    assert.ok(dom.window.document.querySelector('.nd-sidebar__search .nd-sidebar__input'));
    assert.ok(dom.window.document.querySelector('#sidebar-toggle svg'));
    assert.equal(dom.window.document.querySelector('.nl-sidebar'),null);
    assert.ok(dom.window.document.querySelector('.nd-workspace > .nd-main'));
    assert.equal(dom.window.document.querySelector('.nd-topbar__contributions'), null);
    assert.equal(dom.window.document.querySelector('.nd-sidebar__brand .nd-active-app-brand').getAttribute('href'), `/${module}/`);
    assert.equal(dom.window.document.querySelector('.nd-sidebar__brand .nd-active-app-badge').textContent,({nextdeveloper:'DV',nextcontribution:'CT',nextledger:'NL'})[module]);
    assert.equal(dom.window.document.querySelector('.nd-sidebar__footer .nd-active-app-brand'),null);
    assert.ok(dom.window.document.querySelector('.nd-native-mobile-toggle'));
    assert.equal(dom.window.document.querySelector('.nd-sidebar__footer'),null);assert.equal(dom.window.document.querySelector('.nd-sidebar__community'),null);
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
test('native menu shares portal groups, pins and language control',async()=>{
 const dom=new JSDOM(readFileSync('native/nextdeveloper/public/index.html','utf8'),{url:'https://nextlife.example/nextdeveloper/',runScripts:'outside-only'});
 const w=dom.window;w.matchMedia=()=>({matches:false});w.document.documentElement.lang='tr';w.localStorage.setItem('nd_pinned_modules_v1',JSON.stringify(['nextorg']));w.eval(source);
 const nav=w.document.querySelector('#nextlife-modules');nav.innerHTML='<a href="/nextdeveloper/">NextDeveloper</a><a href="/nextorg">NextOrg</a><a href="/nextcode/">NextCode</a>';
 await new Promise(resolve=>setTimeout(resolve,0));
 const groups=[...nav.querySelectorAll('.nd-nav-group')];assert.deepEqual([...groups[0].querySelectorAll('a')].map(a=>new URL(a.href).pathname),['/home','/nextsupport','/nextdesign']);assert.equal(groups[1].querySelector('.nd-nav-item__label').textContent,'NextOrg');
 const dev=groups.find(g=>g.querySelector('.nd-nav-group__title')?.textContent==='Geliştirici');assert.ok(dev);assert.deepEqual([...dev.querySelectorAll('.nd-nav-item__label')].map(a=>a.textContent),['NextCode','NextDeveloper']);
 let changed=false;w.document.querySelector('[data-lang="de"]').addEventListener('click',()=>changed=true);const select=w.document.querySelector('.nd-native-language');select.value='de';select.dispatchEvent(new w.Event('change'));assert.equal(changed,true);assert.ok(w.document.querySelector('#auth-controls').isConnected);dom.window.close();
});
test('Ledger header uses a user dropdown and keeps the original logout handler after auth refresh',async()=>{
 const dom=new JSDOM(readFileSync('native/nextledger/public/index.html','utf8'),{url:'https://nextlife.example/nextledger/',runScripts:'outside-only'});
 const w=dom.window;w.matchMedia=()=>({matches:false});w.eval(source);const box=w.document.querySelector('#auth-controls');
 box.innerHTML='<div class="profile-chip"><span class="avatar">AB</span><span class="profile-name">Test User</span><button class="profile-logout">Logout</button></div>';
 let logoutCalls=0;const logout=box.querySelector('button');logout.onclick=()=>logoutCalls++;
 await new Promise(resolve=>setTimeout(resolve,0));const menu=box.querySelector('details');assert.ok(menu);assert.equal(menu.open,false);assert.equal(menu.querySelector('.profile-logout'),logout);menu.open=true;logout.click();assert.equal(logoutCalls,1);
 w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}));assert.equal(menu.open,false);
 assert.ok(w.document.querySelector('.nd-native-theme-toggle'));assert.ok(w.document.querySelector('.nd-native-notifications'));assert.equal(w.document.querySelectorAll('.nd-native-language').length,1);assert.equal(w.document.querySelector('.language-switcher').hidden,true);
 box.innerHTML='<div class="profile-chip"><span class="profile-name">Refreshed User</span><button class="profile-logout">Logout</button></div>';await new Promise(resolve=>setTimeout(resolve,0));assert.equal(box.querySelectorAll('details').length,1);dom.window.close();
});

test('shared footer keeps the approved credit, NextLife mark, localized links and module contributions',async()=>{
  for(const module of ['nextdeveloper','nextcontribution','nextledger']){
    const dom=new JSDOM(readFileSync(`native/${module}/public/index.html`,'utf8'),{url:`https://nextlife.example/${module}/`,runScripts:'outside-only'});
    const w=dom.window;w.matchMedia=()=>({matches:false});w.document.documentElement.lang='en';w.fetch=()=>Promise.reject(new Error('offline'));w.eval(themeSource);
    // Exercise both creation orders: footer before the shell, then shell-ready relocation.
    w.document.dispatchEvent(new w.Event('DOMContentLoaded'));w.eval(source);await new Promise(resolve=>setTimeout(resolve,0));
    const footer=w.document.querySelector('.nd-workspace > .nd-footer--standard');assert.ok(footer);
    assert.equal(footer.querySelector('.nd-footer__logo').getAttribute('src'),'/assets/logos/nextlife-mark.svg');
    assert.match(footer.textContent,/Murat Delen/);assert.match(footer.textContent,/Human-Centered Transformation Architect/);assert.match(footer.textContent,/2027/);
    assert.equal(footer.querySelector('[data-nd-footer-i="docs"]').closest('a').getAttribute('href'),'https://nextlife.harran.edu.tr/nextsupport/'+module);
    assert.equal(footer.querySelector('[data-nextsupport-online]').getAttribute('href'),'https://nextlife.harran.edu.tr/nextsupport?help=new&module='+module);
    assert.ok(footer.querySelector('a[href="https://nextlife.harran.edu.tr/NextEthics"]'));
    assert.equal(footer.querySelectorAll('.nd-footer__ecosystem a').length,3);
    assert.equal(footer.querySelectorAll('.nd-footer__resources a').length,5);
    for (const [url,label] of [['https://github.com/human-centered-computing/nextagora','NextAgora'],['https://human-centered-computing.github.io/human-centered-universe','Human-Centered Universe']]){
      const link=footer.querySelector('.nd-footer__ecosystem a[href="'+url+'"]');assert.ok(link);assert.equal(link.querySelector('span').textContent,label);assert.equal(link.target,'_blank');assert.match(link.rel,/noopener/);
    }
    assert.equal(footer.querySelector('[data-nd-module-contributions]').getAttribute('href'),'/module-contributions/'+module);
    const impact=footer.querySelector('[data-nd-module-results]');assert.equal(impact.getAttribute('href'),'/module-results/'+module);assert.equal(impact.hidden,false);assert.equal(w.document.querySelectorAll('[data-nd-module-results]').length,1);
    for(const lang of ['tr','de','ar','en']){
      w.document.documentElement.lang=lang;await new Promise(resolve=>setTimeout(resolve,0));
      const dict=JSON.parse(readFileSync(`public/assets/i18n/${lang}.json`,'utf8'));
      assert.equal(footer.querySelector('.nd-footer__ecosystem nav').getAttribute('aria-label'),dict['footer.ecosystem']);
      assert.equal(footer.querySelector('.nd-footer__resources nav').getAttribute('aria-label'),dict['footer.resources']);
      assert.equal(footer.querySelector('.nd-footer__role').textContent,dict['footer.role']);
      assert.equal(footer.querySelector('.nd-footer__field').textContent,dict['app.tagline']);
      assert.equal(footer.querySelector('[data-nd-footer-i="docs"]').textContent,dict['footer.documentation']);
      assert.equal(footer.querySelector('[data-nd-footer-i="humanImpact"]').textContent,dict['footer.humanImpact']);
    }
    w.eval(source);assert.equal(w.document.querySelectorAll('.nd-footer--standard').length,1);
    w.localStorage.setItem('nd_theme_preferences_v3',JSON.stringify({showFooter:false}));
    w.dispatchEvent(new w.StorageEvent('storage',{key:'nd_theme_preferences_v3'}));assert.equal(footer.hidden,true);
    dom.window.close();
  }
});

test('Angular shell keeps module identity above the menu and contribution links out of the topbar',()=>{
  const html=readFileSync('src/app/nextdesign/layout/shell.component.html','utf8');
  const sidebarBrand=html.slice(html.indexOf('<div class="nd-sidebar__brand">'),html.indexOf('@if (theme.showSidebarSearch())'));
  assert.match(sidebarBrand,/nd-active-app-brand/);assert.match(sidebarBrand,/nd-active-app-badge/);assert.match(sidebarBrand,/<nd-module-icon\s+\[module\]="activeModule\(\)\?\.id \|\| 'nextlife'"/);assert.doesNotMatch(html,/nd-sidebar__community|nd-sidebar__footer/);
  assert.doesNotMatch(html,/nd-topbar__contributions/);
  assert.match(html,/nd-mobile-menu-btn/);
  assert.match(readFileSync('src/index.html','utf8'),/rel="icon" type="image\/svg\+xml" href="assets\/logos\/nextlife-mark\.svg\?v=three-centers"/);
});

test('native header uses the exact badge from the current menu',async()=>{
 const dom=new JSDOM(readFileSync('native/nextdeveloper/public/index.html','utf8'),{url:'https://nextlife.example/nextdeveloper/',runScripts:'outside-only'});
 const w=dom.window;w.matchMedia=()=>({matches:false});w.eval(source);
 w.document.querySelector('#nextlife-modules').innerHTML='<a href="/nextdeveloper/"><span class="nav-icon">DV</span>NextDeveloper</a>';
 await new Promise(resolve=>setTimeout(resolve,0));assert.equal(w.document.querySelector('.nd-active-app-badge').textContent,'DV');
 w.document.querySelector('#nextlife-modules').innerHTML='<a href="/nextdeveloper/"><span class="nav-icon">DX</span>NextDeveloper</a>';
 await new Promise(resolve=>setTimeout(resolve,0));assert.equal(w.document.querySelector('.nd-active-app-badge').textContent,'DX');dom.window.close();
});

test('native navigation uses catalog groups, canonical native hrefs and Angular search structure',async()=>{
  const dom=new JSDOM(readFileSync('native/nextcontribution/public/index.html','utf8'),{url:'https://nextlife.example/nextcontribution/',runScripts:'outside-only'});
  const w=dom.window;w.matchMedia=()=>({matches:false});w.document.documentElement.lang='tr';w.eval(source);
  const nav=w.document.querySelector('#nextlife-modules');
  nav.innerHTML='<section class="nav-section"><h2>Operasyon</h2><a href="/nextnotify" data-nd-section="Operasyon"><span class="nav-icon">NF</span><span class="nav-label">NextNotify</span></a></section><section class="nav-section"><h2>Geliştirici</h2><a href="/nextcode">NextCode</a><a href="/nextdeveloper">NextDeveloper</a></section><a href="/nextcontribution" data-nd-section="Analiz ve Sistem">NextContribution</a>';
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(nav.querySelector('.nav-section,.nav-icon,.nav-label'),null);
  assert.equal(nav.querySelector('a[href="/nextcode/"]').querySelector('.nd-nav-item__badge').textContent,'CD');
  assert.equal(nav.querySelector('a[href="/nextcontribution/"]').getAttribute('aria-current'),'page');
  assert.ok([...nav.querySelectorAll('.nd-nav-group')].some(g=>g.querySelector('.nd-nav-group__title')?.textContent==='Operasyon'&&g.querySelector('a[href="/nextnotify"]')));
  const input=w.document.querySelector('.nd-sidebar__input');input.value='NextNotify';input.dispatchEvent(new w.Event('input'));
  assert.equal(nav.querySelector('a[href="/nextcode/"]').hidden,true);
  assert.equal(nav.querySelector('a[href="/nextnotify"]').hidden,false);
  w.document.querySelector('.nd-sidebar__search-clear').click();assert.equal(nav.querySelector('a[href="/nextcode/"]').hidden,false);
  dom.window.close();
});
test('NextCode mounts exactly the same sidebar classes without replacing Forgejo content',async()=>{
  const dom=new JSDOM('<!doctype html><html lang="tr"><body class="nd-forgejo-shell"><aside id="nd-code-sidebar"><a class="nd-code-brand" href="/home">NextLife</a><strong>NextCode</strong><input type="search"><nav><a href="/home">NextLife</a><h2>Geliştirici</h2><a href="/nextcode">NextCode</a><a href="/nextdeveloper">NextDeveloper</a><h2>Veri ve Katılım</h2><a href="/nextvoice">NextVoice</a></nav></aside><main id="forgejo-content">Repository content</main></body></html>',{url:'https://nextlife.example/nextcode/',runScripts:'outside-only'});
  const w=dom.window;w.matchMedia=()=>({matches:false});const nativeContent=w.document.querySelector('#forgejo-content');w.eval(source);
  assert.ok(w.document.querySelector('#nd-code-sidebar.nd-sidebar .nd-sidebar__brand'));
  assert.equal(w.document.querySelector('.nd-active-app-badge').textContent,'CD');
  assert.equal(w.document.querySelector('a.nd-nav-item--active').getAttribute('href'),'/nextcode/');
  assert.ok(w.document.querySelector('.nd-sidebar__search .nd-sidebar__input'));
  assert.equal(w.document.querySelector('#forgejo-content'),nativeContent);
  w.document.querySelector('.nd-sidebar__collapse-btn').click();assert.ok(w.document.body.classList.contains('nd-shell--collapsed'));
  const nav=w.document.querySelector('#nd-code-sidebar nav');nav.innerHTML='<h2>Geliştirici</h2><a href="/nextcode">NextCode</a>';
  await new Promise(resolve=>setTimeout(resolve,0));assert.ok(nav.querySelector('.nd-nav-item__badge'));assert.equal(nav.querySelector('a.nd-nav-item--active').getAttribute('href'),'/nextcode/');
  dom.window.close();
});

test('Angular shared footer links to NextResult for the selected module',()=>{
 const html=readFileSync('src/app/nextdesign/layout/shell.component.html','utf8');
 const footer=html.slice(html.indexOf('<footer class="nd-footer nd-footer--standard"'),html.indexOf('</footer>',html.indexOf('<footer class="nd-footer nd-footer--standard"')));
 assert.ok(footer.includes("[routerLink]=\"['/module-results', moduleId]\""));
 assert.ok(footer.includes("{{ 'footer.humanImpact' | t }}"));
 assert.ok(footer.includes("[routerLink]=\"['/module-contributions', moduleId]\""));
});

test('Angular footer includes both Human-Centered Computing project links',()=>{
 const html=readFileSync('src/app/nextdesign/layout/shell.component.html','utf8');
 const ecosystem=html.slice(html.indexOf('<div class="nd-footer__group nd-footer__ecosystem">'),html.indexOf('<div class="nd-footer__group nd-footer__resources">'));
 for(const url of ['https://github.com/human-centered-computing/nextagora','https://human-centered-computing.github.io/human-centered-universe'])assert.ok(ecosystem.includes('href="'+url+'" target="_blank" rel="noopener noreferrer"'));
});

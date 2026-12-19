/* Shared workspace identity and reading mode for the native NextLife shells. */
(() => {
  const host = document.querySelector('.nd-native-shell .nl-content .nextdev-page');
  const key = 'nextlife.workspace.detail-mode';
  const modules = {
    nextdeveloper: { name:'NextDeveloper', icon:'M4 4h16v16H4zM7 9l3 3-3 3m5 0h5',
      tr:['İhtiyaçtan Çalışan Çözüme'],
      en:['From Need to Working Solution'] },
    nextcontribution: { name:'NextContribution', icon:'M12 4v8m-4-4h8M3 17l3-4 5 2h4a2 2 0 0 1 0 4h-4m6-3 3-2 2 2-5 5H8l-4-2',
      tr:['Emeği Kaydet, Katkıyı Görünür Kıl'],
      en:['Record the Work, Recognize the Contribution'] },
    nextledger: { name:'NextLedger', icon:'M5 4h14v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm2 0v16m3-12h6m-6 4h6m-6 4h3',
      tr:['Kayıtlar Doğrulanabilir Bir İz Bıraksın'],
      en:['Leave a Verifiable Record Trail'] },
  };
  const module = modules[location.pathname.split('/').filter(Boolean)[0]];
  if (!host || !module || host.querySelector('.nd-native-work-area-header')) return;
  const tabs = host.querySelector('nav.tabs[role="tablist"]');
  if (!tabs) return;
  const el = (tag, css) => { const node = document.createElement(tag); if (css) node.className = css; return node; };
  const header = el('header','nd-native-work-area-header nd-work-area-header');
  const identity = el('div','nd-work-area-identity');
  const name = el('div','nd-work-area-name');
  const logo = el('span','nd-work-area-mark');
  logo.setAttribute('aria-hidden','true');
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');
  const shape = document.createElementNS(svg.namespaceURI,'path');
  shape.setAttribute('d',module.icon);
  svg.append(shape); logo.append(svg);
  const label = el('p','nd-work-area-module'); label.textContent = module.name;
  name.append(logo,label);
  const mode = el('div','nd-native-view-toggle'); mode.setAttribute('role','group');
  const simple = el('button'), more = el('button');
  simple.type = 'button'; more.type = 'button';
  const slogan = el('p','nd-work-area-slogan');
  const controls = el('div','nd-work-area-controls');
  const pin = el('button','nd-work-area-pin'); pin.type = 'button';
  const pinIcon = document.createElementNS(svg.namespaceURI,'svg');
  pinIcon.setAttribute('viewBox','0 0 24 24');
  pinIcon.setAttribute('aria-hidden','true');
  pinIcon.setAttribute('focusable','false');
  const pinBody = document.createElementNS(svg.namespaceURI,'path');
  pinBody.setAttribute('class','nd-pin-body');
  pinBody.setAttribute('d','m16 9 1-5 .8-.8a.7.7 0 0 0-.5-1.2H6.7a.7.7 0 0 0-.5 1.2L7 4l1 5-3 3v2h14v-2z');
  const pinStem = document.createElementNS(svg.namespaceURI,'path');
  pinStem.setAttribute('d','M12 14v7');
  pinIcon.append(pinBody,pinStem); pin.append(pinIcon);
  mode.append(simple,more); controls.append(mode,pin); identity.append(name,slogan,controls);
  const pinKey = 'nextlife.workspace.menu-pinned.' + location.pathname.split('/').filter(Boolean)[0];
  let pinned = false;
  try { pinned = sessionStorage.getItem(pinKey) === '1'; } catch { /* optional persistence */ }
  function paintPin() {
    const tr = document.documentElement.lang.split('-')[0] === 'tr';
    pin.title = tr ? (pinned ? 'Serbest bırak' : 'Sabitle') : (pinned ? 'Unpin' : 'Pin');
    pin.setAttribute('aria-label',tr ? 'Modül alt menüsünü sabitle' : 'Pin module menu');
    pin.setAttribute('aria-pressed',String(pinned));
    header.classList.toggle('nd-work-area-header--pinned',pinned);
  }
  pin.addEventListener('click', () => {
    pinned = !pinned;
    try { if (pinned) sessionStorage.setItem(pinKey,'1'); else sessionStorage.removeItem(pinKey); } catch { /* in-memory fallback */ }
    paintPin();
  });
  const menu = el('div','nd-work-area-tools');
  menu.id = 'nd-active-module-menu';
  pin.setAttribute('aria-controls',menu.id);
  header.append(identity,menu);
  host.prepend(header);
  menu.append(tabs); // Moving existing tabs retains their own actions and listeners.
  let detailed = false;
  try { detailed = sessionStorage.getItem(key) === 'detailed'; } catch { /* optional persistence */ }
  function paintMode() {
    simple.setAttribute('aria-pressed', String(!detailed));
    more.setAttribute('aria-pressed', String(detailed));
  }
  function setMode(value) {
    detailed = value;
    try { sessionStorage.setItem(key, value ? 'detailed' : 'simple'); } catch { /* in-memory reading mode */ }
    paintMode();
  }
  function localize() {
    const lang=document.documentElement.lang.split('-')[0];
    const [group,a,b] = ({
      tr:['Çalışma Alanı Görünümü','Sade','Ayrıntılı'],
      en:['Workspace view','Simple','Detailed'],
      de:['Arbeitsbereichsansicht','Einfach','Detailliert'],
      ar:['عرض مساحة العمل','مبسّط','مفصّل'],
    })[lang] || ['Workspace view','Simple','Detailed'];
    mode.setAttribute('aria-label',group); simple.textContent=a; more.textContent=b;
    const [title] = lang === 'tr' ? module.tr : module.en;
    slogan.textContent=title; slogan.lang=lang === 'tr' ? 'tr' : 'en';
    paintPin();
  }
  simple.addEventListener('click', () => setMode(false));
  more.addEventListener('click', () => setMode(true));
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  localize(); paintMode();
})();

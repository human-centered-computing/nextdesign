/* Adapt the native frontend chrome without replacing forms, IDs or event handlers. */
(() => {
  const shell = document.querySelector('.nl-shell');
  const sidebar = document.querySelector('#nl-sidebar');
  const header = document.querySelector('.nl-topbar');
  const content = document.querySelector('.nl-content');
  const toggle = document.querySelector('#sidebar-toggle');
  if (!shell || !sidebar || !header || !content || !toggle || shell.dataset.ndAdapted) return;
  shell.dataset.ndAdapted = 'true';
  shell.classList.add('nd-shell','nd-native-shell');
  sidebar.classList.add('nd-sidebar');
  header.classList.add('nd-topbar');
  content.classList.add('nd-main');
  const workspace = document.createElement('div'); workspace.className = 'nd-workspace';
  const brand = document.createElement('div'); brand.className = 'nd-sidebar__brand';
  const title = document.createElement('strong'); title.className = 'nd-native-title';
  title.textContent = document.querySelector('h1')?.textContent.trim() || 'NextLife';
  toggle.classList.add('nd-sidebar__collapse-btn'); brand.append(title,toggle);
  const nav = sidebar.querySelector('nav'); if (nav) nav.classList.add('nd-sidebar__nav');
  const filter = document.createElement('input'); filter.type='search'; filter.className='nd-native-filter';
  const labels={en:'Filter modules',tr:'Modülleri filtrele',de:'Module filtern',ar:'تصفية الوحدات'};
  const translateFilter=()=>{filter.placeholder=labels[document.documentElement.lang] || labels.en;filter.setAttribute('aria-label',filter.placeholder);};translateFilter();
  new MutationObserver(translateFilter).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  sidebar.prepend(brand,filter);
  filter.addEventListener('input',()=>{ for(const link of sidebar.querySelectorAll('nav a')) link.hidden=!link.textContent.toLocaleLowerCase().includes(filter.value.toLocaleLowerCase()); });
  const backdrop=document.querySelector('#sidebar-backdrop');
  const oldBody=shell.querySelector('.nl-shell-body');
  workspace.append(header,content); shell.append(sidebar,workspace); if(backdrop) shell.append(backdrop);
  if(oldBody && !oldBody.children.length) oldBody.remove();
  const mobile=document.createElement('button'); mobile.type='button'; mobile.className='nd-native-mobile-toggle';
  mobile.textContent='☰'; mobile.setAttribute('aria-label',toggle.getAttribute('aria-label') || 'Menu'); header.prepend(mobile);
  const close=()=>{shell.classList.remove('nd-shell--mobile-open');sidebar.classList.remove('open');mobile.setAttribute('aria-expanded','false'); if(backdrop)backdrop.classList.add('hidden');};
  const switchMenu=(event)=>{
    event.preventDefault();event.stopImmediatePropagation();
    if(window.matchMedia('(max-width:960px)').matches){const open=!shell.classList.contains('nd-shell--mobile-open');shell.classList.toggle('nd-shell--mobile-open',open);sidebar.classList.toggle('open',open);mobile.setAttribute('aria-expanded',String(open));if(backdrop)backdrop.classList.toggle('hidden',!open);}
    else {const collapsed=!shell.classList.contains('nd-shell--collapsed');shell.classList.toggle('nd-shell--collapsed',collapsed);sidebar.classList.toggle('collapsed',collapsed);toggle.setAttribute('aria-pressed',String(collapsed));try{localStorage.setItem('nd_sidebar_collapsed',collapsed?'1':'0');}catch{}}
  };
  toggle.addEventListener('click',switchMenu,true);mobile.addEventListener('click',switchMenu);
  if(backdrop)backdrop.addEventListener('click',close,true);
  document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
  try{if(localStorage.getItem('nd_sidebar_collapsed')==='1'){shell.classList.add('nd-shell--collapsed');sidebar.classList.add('collapsed');}}catch{}
  const sectionNames={tr:['Kimlik ve Yetki','Veri ve Katılım','Operasyon','Geliştirici','Analiz ve Sistem','Güvenlik ve Yönetişim'],en:['Identity & Access','Data & Participation','Operations','Developer','Analysis & System','Security & Governance'],de:['Identität und Zugriff','Daten und Beteiligung','Betrieb','Entwicklung','Analyse und System','Sicherheit und Governance'],ar:['الهوية والصلاحيات','البيانات والمشاركة','العمليات','التطوير','التحليل والنظام','الأمن والحوكمة']};
  const sections={"nextai": 4, "nextcode": 3, "nextcontribution": 4, "nextdeveloper": 3, "nextid": 0, "nextlog": 4, "nextorg": 0, "nextproject": 1, "nextresult": 1, "nextrole": 0, "nextsupport": 2, "nextvoice": 1, "nexthuman": 4, "nextledger": 5, "nextvoicecenter": 1, "nextvoiceresponse": 1};
  const idOf=link=>new URL(link.href,location.href).pathname.split('/').filter(Boolean)[0]||'home';
  let rebuilding=false;
  const observer=new MutationObserver(()=>syncLinks());
  const syncLinks=()=>{
    if(!nav||rebuilding)return;rebuilding=true;observer.disconnect();
    const links=new Map();for(const link of nav.querySelectorAll('a')){const id=idOf(link);if(!links.has(id))links.set(id,link);}
    const makeLink=(id,name)=>{const link=document.createElement('a');link.href='/'+id;const label=document.createElement('span');label.className='nav-label nd-nav-item__label';label.textContent=name;const badge=document.createElement('span');badge.className='nav-icon nd-nav-item__badge';badge.textContent=id==='home'?'⌂':name.replace('Next','').slice(0,2).toUpperCase();link.append(badge,label);return link;};
    if(links.size){
      if(!links.has('home'))links.set('home',makeLink('home','NextLife'));
      for(const [id,name] of [['nextsupport','NextSupport'],['nextdesign','NextDesign']])if(!links.has(id))links.set(id,makeLink(id,name));
      nav.replaceChildren();
      const appendGroup=(heading,items)=>{if(!items.length)return;const group=document.createElement('div');group.className='nd-nav-group nav-section';if(heading){const h=document.createElement('div');h.className='nd-nav-group__title';h.textContent=heading;group.append(h);}for(const item of items)group.append(item);nav.append(group);};
      appendGroup('', ['home','nextsupport','nextdesign'].map(id=>links.get(id)).filter(Boolean));
      let pins=['nextvoice','nextorg','nextdeveloper'];try{const stored=JSON.parse(localStorage.getItem('nd_pinned_modules_v1'));if(Array.isArray(stored))pins=stored;}catch{}
      const lang=document.documentElement.lang||'en';
      appendGroup(({tr:'Sabitlenen Modüller',en:'Pinned modules',de:'Angeheftete Module',ar:'الوحدات المثبتة'})[lang]||'Pinned modules',pins.filter(id=>links.has(id)).map(id=>links.get(id).cloneNode(true)));
      for(let index=0;index<6;index++)appendGroup((sectionNames[lang]||sectionNames.en)[index],[...links].filter(([id])=>sections[id]===index&&!['home','nextsupport','nextdesign'].includes(id)).sort((a,b)=>a[0].localeCompare(b[0])).map(([,link])=>link));
      appendGroup('',[...links].filter(([id])=>!(id in sections)&&!['home','nextsupport','nextdesign'].includes(id)).map(([,link])=>link));
    }
    for(const link of nav.querySelectorAll('a')){link.classList.add('nd-nav-item');link.classList.toggle('nd-nav-item--active',link.classList.contains('active'));link.hidden=!link.textContent.toLocaleLowerCase().includes(filter.value.toLocaleLowerCase());}
    rebuilding=false;observer.observe(nav,{childList:true,subtree:true});
  };
  syncLinks();
  new MutationObserver(()=>syncLinks()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('storage',event=>{if(event.key==='nd_pinned_modules_v1')syncLinks();});
  const switcher=header.querySelector('.language-switcher');
  if(switcher){const select=document.createElement('select');select.className='nd-native-language';select.setAttribute('aria-label','Language');for(const [code,label] of [['tr','Türkçe'],['en','English'],['de','Deutsch'],['ar','العربية']]){const option=document.createElement('option');option.value=code;option.textContent=label;select.append(option);}select.value=document.documentElement.lang||'en';select.addEventListener('change',()=>switcher.querySelector('[data-lang="'+select.value+'"]')?.click());switcher.hidden=true;switcher.after(select);new MutationObserver(()=>{select.value=document.documentElement.lang||'en';}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
})();

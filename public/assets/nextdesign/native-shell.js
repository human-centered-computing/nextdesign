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

  // Common NextDesign footer; native product forms and original handlers are untouched.
  const footerTemplate=document.createElement('template');
  footerTemplate.innerHTML=`<footer class="nd-footer nd-footer--standard" aria-label="NextLife">
  <div class="nd-footer__inner">
    <div class="nd-footer__main">
      <div class="nd-footer__brand">
        <!-- Original NextLife logo: NextDesign/public/assets/logos/logo.svg -->
        <div class="nd-footer__logo-wrap"><img class="nd-footer__logo" src="assets/logos/logo.svg" alt="NextLife" width="600" height="130"></div>
        <span class="nd-footer__field" data-nd-footer-i="field">Human-Centered Computing</span>
      </div>

      <div class="nd-footer__credit">
        <span class="nd-footer__eyebrow" data-nd-footer-i="credit">Project leadership</span>
        <strong><a class="nd-footer__founder" href="https://muratdelen.com" target="_blank" rel="noopener noreferrer"><bdi>Murat Delen</bdi></a></strong>
        <span class="nd-footer__role" data-nd-footer-i="role">Founder &amp; Human-Centered Transformation Architect</span>
      </div>

      <div class="nd-footer__resources">
        <span class="nd-footer__eyebrow" data-nd-footer-i="resources">Resources</span>
        <nav class="nd-footer__links" aria-label="Footer links">
        <a class="nd-footer__link" href="https://github.com/human-centered-computing" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></svg><span>GitHub</span><span class="nd-footer__external" aria-hidden="true">↗</span></a>
        <a class="nd-footer__link" href="https://nextlife.harran.edu.tr/nextsupport"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6C8 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2zm0 0v15"/></svg><span data-nd-footer-i="docs">Documentation</span></a>
        <a class="nd-footer__link" href="https://nextlife.harran.edu.tr/NextEthics"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3z"/><path d="m9 12 2 2 4-4"/></svg><span data-nd-footer-i="privacy">Privacy</span></a>
        <a hidden class="nd-footer__link nd-footer__contributions" data-nd-module-contributions="true"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v5m0 0H5v5m7-5h7v5"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/></svg><span data-nd-footer-i="contributions">Contributions</span></a>
      </nav>
      </div>
    </div>
  </div>
  <div class="nd-footer__bottom">
    <div class="nd-footer__bottom-inner">
      <div class="nd-footer__mission">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.5 8.8-8.5a5.5 5.5 0 0 0 0-7.8z"/></svg>
        <span data-nd-footer-i="mission">Built with humans and AI, for humanity.</span>
      </div>
      <span class="nd-footer__copyright">© 2027 <bdi>NextLife</bdi></span>
    </div>
  </div>
</footer>`;
  const footer=footerTemplate.content.firstElementChild;
  const footerLabels={
  "en": {
    "field": "Human-Centered Computing",
    "credit": "Project leadership",
    "role": "Founder & Human-Centered Transformation Architect",
    "resources": "Resources",
    "docs": "Documentation",
    "privacy": "Privacy",
    "mission": "Built with humans and AI, for humanity.",
    "contributions": "Contributions",
    "navigation": "Footer links"
  },
  "tr": {
    "field": "İnsan Merkezli Bilişim",
    "credit": "Proje liderliği",
    "role": "Kurucu ve İnsan Merkezli Dönüşüm Mimarı",
    "resources": "Kaynaklar",
    "docs": "Dokümantasyon",
    "privacy": "Gizlilik",
    "mission": "İnsanlık için, insan ve yapay zekâ iş birliğiyle geliştirildi.",
    "contributions": "Katkılar",
    "navigation": "Alt bilgi bağlantıları"
  },
  "de": {
    "field": "Menschenzentrierte Informatik",
    "credit": "Projektleitung",
    "role": "Gründer und Architekt für menschenzentrierte Transformation",
    "resources": "Ressourcen",
    "docs": "Dokumentation",
    "privacy": "Datenschutz",
    "mission": "Von Menschen und KI gemeinsam entwickelt – für die Menschheit.",
    "contributions": "Beiträge",
    "navigation": "Fußzeilenlinks"
  },
  "ar": {
    "field": "الحوسبة المتمحورة حول الإنسان",
    "credit": "قيادة المشروع",
    "role": "المؤسس ومهندس التحول المتمحور حول الإنسان",
    "resources": "الموارد",
    "docs": "التوثيق",
    "privacy": "الخصوصية",
    "mission": "طُوّر بتعاون الإنسان والذكاء الاصطناعي من أجل الإنسانية.",
    "contributions": "المساهمات",
    "navigation": "روابط تذييل الصفحة"
  }
};
  const legacyContribution=document.querySelector('[data-nd-module-contributions]');
  const contribution=footer.querySelector('[data-nd-module-contributions]');
  const currentModule=location.pathname.split('/').filter(Boolean)[0];
  if(['nextdeveloper','nextcontribution','nextledger'].includes(currentModule)){
    contribution.href='/module-contributions/'+currentModule;contribution.hidden=false;
  }else if(legacyContribution){
    contribution.href=legacyContribution.href;contribution.hidden=false;
  }
  if(legacyContribution){
    const oldFooter=legacyContribution.closest('.nd-native-contributions-footer');
    legacyContribution.remove();
    if(oldFooter&&!oldFooter.children.length&&!oldFooter.textContent.trim())oldFooter.remove();
  }
  const syncFooter=()=>{
    const lang=(document.documentElement.lang||'en').toLowerCase().split('-')[0];
    const copy=footerLabels[lang]||footerLabels.en;
    for(const element of footer.querySelectorAll('[data-nd-footer-i]'))element.textContent=copy[element.dataset.ndFooterI];
    footer.querySelector('nav').setAttribute('aria-label',copy.navigation);
    let preferences={};try{preferences=JSON.parse(localStorage.getItem('nd_theme_preferences_v3')||'{}')||{};}catch{}
    footer.hidden=preferences.showFooter===false;
  };
  workspace.append(footer);syncFooter();
  new MutationObserver(syncFooter).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('storage',event=>{if(event.key==='nd_theme_preferences_v3')syncFooter();});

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
    const makeLink=(id,name)=>{const link=document.createElement('a');link.href='/'+id;const label=document.createElement('span');label.className='nav-label nd-nav-item__label';label.textContent=name;const badge=document.createElement('span');badge.className='nav-icon nd-nav-item__badge';badge.textContent=id==='home'?'⌂':id==='nextdesign'?'ND':name.replace('Next','').slice(0,2).toUpperCase();link.append(badge,label);return link;};
    if(links.size){
      if(!links.has('home'))links.set('home',makeLink('home','NextLife'));
      for(const [id,name] of [['nextsupport','NextSupport'],['nextdesign','NextDesign']])if(!links.has(id))links.set(id,makeLink(id,name));
      const homeLabel=links.get('home')?.querySelector('.nav-label,.nd-nav-item__label');if(homeLabel)homeLabel.textContent='NextLife';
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
  const auth=header.querySelector('#auth-controls');
  const profileWords={tr:{language:'Dil seçimi',theme:'Açık / Koyu tema değiştir',account:'Hesabım',design:'Görünüm ayarları'},en:{language:'Language selection',theme:'Toggle light / dark theme',account:'My account',design:'Appearance settings'},de:{language:'Sprachauswahl',theme:'Hell / Dunkel wechseln',account:'Mein Konto',design:'Darstellung'},ar:{language:'اختيار اللغة',theme:'تبديل المظهر',account:'حسابي',design:'إعدادات المظهر'}};
  const words=()=>profileWords[document.documentElement.lang]||profileWords.en;
  const select=header.querySelector('.nd-native-language');
  const localize=()=>{if(select)select.setAttribute('aria-label',words().language);};localize();
  const actions=header.querySelector('.top-actions');
  const themeButton=document.createElement('button');themeButton.type='button';themeButton.className='nd-native-theme-toggle';
  const updateTheme=()=>{themeButton.textContent=document.documentElement.getAttribute('data-nd-mode')==='dark'?'☀':'☾';themeButton.setAttribute('aria-label',words().theme);};updateTheme();
  themeButton.addEventListener('click',()=>{let settings={};try{settings=JSON.parse(localStorage.getItem('nd_theme_preferences_v3')||'{}')||{};}catch{}const mode=document.documentElement.getAttribute('data-nd-mode')==='dark'?'light':'dark';document.documentElement.setAttribute('data-nd-mode',mode);try{localStorage.setItem('nd_theme_preferences_v3',JSON.stringify({...settings,mode}));}catch{}updateTheme();});
  if(actions){actions.insertBefore(themeButton,auth);const notifications=document.createElement('a');notifications.href='/nextnotify';notifications.className='nd-native-notifications';notifications.textContent='🔔';notifications.setAttribute('aria-label',document.documentElement.lang==='tr'?'Bildirimler':'Notifications');actions.insertBefore(notifications,auth);}
  const profileObserver=new MutationObserver(()=>adaptProfile());
  const adaptProfile=()=>{
    if(!auth)return;profileObserver.disconnect();
    const chip=auth.querySelector('.profile-chip');
    if(chip&&!chip.querySelector('.nd-native-profile-menu')){
      const logout=chip.querySelector('.profile-logout');const name=chip.querySelector('.profile-name');const avatar=chip.querySelector('.avatar');
      if(logout&&name){
        const details=document.createElement('details');details.className='nd-native-profile-menu';
        const summary=document.createElement('summary');summary.className='nd-profile-chip';
        if(avatar){avatar.classList.add('nd-avatar');summary.append(avatar);}const copy=document.createElement('span');copy.className='nd-profile-chip__copy';const role=document.createElement('small');role.textContent='NextID SSO';copy.append(name,role);summary.append(copy);
        const arrow=document.createElement('span');arrow.textContent='▾';arrow.setAttribute('aria-hidden','true');summary.append(arrow);
        const menu=document.createElement('div');menu.className='nd-profile-dropdown';
        for(const [key,url] of [['account','https://nextid.harran.edu.tr/realms/harranuniversity/account/'],['design','/nextdesign'],['notifications','/nextnotify'],['messages','/nextmessage'],['search','/nextsearch']]){const link=document.createElement('a');link.href=url;link.textContent=words()[key]||({tr:{notifications:'Bildirimler',messages:'Mesajlar',search:'Arama'},en:{notifications:'Notifications',messages:'Messages',search:'Search'},de:{notifications:'Benachrichtigungen',messages:'Nachrichten',search:'Suche'},ar:{notifications:'الإشعارات',messages:'الرسائل',search:'البحث'}}[document.documentElement.lang]||{notifications:'Notifications',messages:'Messages',search:'Search'})[key];link.className='nd-profile-dropdown__item';menu.append(link);}
        logout.classList.add('nd-profile-dropdown__item');menu.append(logout);details.append(summary,menu);chip.append(details);
      }
    }
    profileObserver.observe(auth,{childList:true,subtree:true});
  };
  adaptProfile();
  document.addEventListener('click',event=>{for(const menu of header.querySelectorAll('.nd-native-profile-menu[open]'))if(!menu.contains(event.target))menu.open=false;});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const menu of header.querySelectorAll('.nd-native-profile-menu[open]')){menu.open=false;menu.querySelector('summary').focus();}});
  new MutationObserver(()=>{localize();updateTheme();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-nd-mode']});
})();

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
  const pathModule = location.pathname.split('/').filter(Boolean)[0];
  const moduleId = ['nextdeveloper','nextcontribution','nextledger'].includes(pathModule) ? pathModule : title.textContent.trim().toLowerCase();
  const contribution = document.createElement('a'); contribution.className='nd-topbar__contributions';
  contribution.href='/module-contributions/'+moduleId;
  const start=document.createElement('div');start.className='nd-native-topbar-start';start.append(mobile,contribution);header.prepend(start);
  const sidebarFooter=document.createElement('footer');sidebarFooter.className='nd-sidebar__footer';
  const activeBrand=document.createElement('a');activeBrand.className='nd-active-app-brand';activeBrand.href='/'+moduleId+'/';
  const activeCopy=document.createElement('span');activeCopy.className='nd-active-app-copy';
  const activeSection=document.createElement('small');activeCopy.append(title,activeSection);activeBrand.append(activeCopy);
  const community=document.createElement('a');community.className='nd-footer__link nd-sidebar__community';community.href='https://github.com/human-centered-computing';community.target='_blank';community.rel='noopener noreferrer';
  sidebarFooter.append(activeBrand,community);sidebar.append(sidebarFooter);
  const contributionLabels={tr:['Katkı','Katkı için tıklayınız','İnsan Merkezli Bilişim'],en:['Contribute','Click to contribute','Human-Centered Computing'],de:['Beitragen','Zum Beitragen klicken','Menschenzentrierte Informatik'],ar:['المساهمة','انقر للمساهمة','الحوسبة المتمحورة حول الإنسان']};
  const translateContribution=()=>{const lang=document.documentElement.lang;const labels=contributionLabels[lang]||contributionLabels.en;contribution.textContent=labels[0];contribution.title=labels[1];community.textContent=labels[2];activeSection.textContent=(sectionNames[lang]||sectionNames.en)[sections[moduleId]??3];};
  translateContribution();new MutationObserver(translateContribution).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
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
  document.dispatchEvent(new Event('nd:native-shell-ready'));
})();

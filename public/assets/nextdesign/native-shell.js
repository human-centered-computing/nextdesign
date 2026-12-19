/* Adapt the native frontend chrome without replacing forms, IDs or event handlers. */
(() => {

  // All native navigation uses the Angular shell's class names, dimensions and menu ordering.
  const sectionNames={tr:['Kimlik ve Yetki','Veri ve Katılım','Operasyon','Geliştirici','Analiz ve Sistem','Güvenlik ve Yönetişim'],en:['Identity & Access','Data & Participation','Operations','Developer','Analysis & System','Security & Governance'],de:['Identität & Rechte','Daten & Beteiligung','Betrieb','Entwicklung','Analyse & System','Sicherheit & Governance'],ar:['الهوية والصلاحيات','البيانات والمشاركة','العمليات','التطوير','التحليل والنظام','الأمن والحوكمة']};
  const menuWords={en:['Filter modules...','Pinned Modules','Collapse sidebar','Expand sidebar','Open navigation menu','All Modules','No matching modules or commands found.'],tr:['Modül filtrele...','Sabitlenen Modüller','Menüyü daralt','Menüyü genişlet','Gezinme menüsünü aç','Tüm Modüller','Eşleşen modül veya komut bulunamadı.'],de:['Module filtern...','Angeheftete Module','Seitenleiste einklappen','Seitenleiste ausklappen','Navigationsmenü öffnen','Alle Module','Keine passenden Module oder Befehle gefunden.'],ar:['تصفية الوحدات...','الوحدات المثبتة','طي الشريط الجانبي','توسيع الشريط الجانبي','فتح قائمة التنقل','جميع الوحدات','لا توجد وحدات أو أوامر مطابقة.']};
  const catalogDefaults={"nextai":["AI","Analiz ve Sistem"],"nextcode":["CD","Geliştirici"],"nextcontribution":["CT","Analiz ve Sistem"],"nextdeveloper":["DV","Geliştirici"],"nextid":["ID","Kimlik ve Yetki"],"nextlog":["LG","Analiz ve Sistem"],"nextorg":["OR","Kimlik ve Yetki"],"nextproject":["PR","Veri ve Katılım"],"nextresult":["RS","Veri ve Katılım"],"nextrole":["RL","Kimlik ve Yetki"],"nextsupport":["SP","Operasyon"],"nextvoice":["VC","Veri ve Katılım"],"nexthuman":["NH","Analiz ve Sistem"],"nextledger":["NL","Güvenlik ve Yönetişim"],"nextroadmap":["RM","Geliştirici"],"nextvoicecenter":["VC","Veri ve Katılım"],"nextvoiceresponse":["VR","Veri ve Katılım"]};
  const sectionFallback={"nextperson":0,"nextagora":1,"nextcollect":1,"nextform":1,"nextknowledge":1,"nextview":1,"nextvote":1,"nextapproval":2,"nextarchive":2,"nextdocs":2,"nextflow":2,"nextintegration":2,"nextmessage":2,"nextnotify":2,"nextstorage":2,"nexttask":2,"nextarchitecture":4,"nextconfig":4,"nextdata":4,"nextdesign":4,"nextdevops":4,"nexthumancenteredtransformationarchitect":4,"nextmonitor":4,"nextopensource":4,"nextreport":4,"nextroadmap":3,"nextsearch":4,"nextaudit":5,"nextcouncil":5,"nextsecurity":5};
  const iconFallback={"nextagora":"AG","nextapproval":"AP","nextarchive":"AR","nextarchitecture":"AC","nextaudit":"AU","nextcollect":"CL","nextconfig":"CF","nextcouncil":"CN","nextdata":"DT","nextdesign":"ND","nextdevops":"DO","nextdocs":"DC","nextflow":"FL","nextform":"FM","nexthumancenteredtransformationarchitect":"HA","nextintegration":"IN","nextknowledge":"KN","nextmessage":"MS","nextmonitor":"MN","nextnotify":"NF","nextopensource":"OS","nextperson":"PS","nextreport":"RP","nextroadmap":"RM","nextsearch":"SR","nextsecurity":"SC","nextstorage":"ST","nexttask":"TK","nextview":"VW","nextvote":"VT"};
  const lang=()=>document.documentElement.lang.split('-')[0]||'en';
  const navWords=()=>menuWords[lang()]||menuWords.en;
  const languageSections=()=>sectionNames[lang()]||sectionNames.en;
  const prefs=()=>{try{return JSON.parse(localStorage.getItem('nd_theme_preferences_v3')||'{}')||{};}catch{return {};}};
  const collapsedPref=()=>{const p=prefs();if(typeof p.sidebarCollapsed==='boolean')return p.sidebarCollapsed;try{return localStorage.getItem('nd_sidebar_collapsed')==='1';}catch{return false;}};
  const writeCollapsed=value=>{try{localStorage.setItem('nd_sidebar_collapsed',value?'1':'0');localStorage.setItem('nd_theme_preferences_v3',JSON.stringify({...prefs(),sidebarCollapsed:value}));}catch{}};
  const isMobile=()=>window.matchMedia('(max-width:960px)').matches;
  const sectionIndex=(id,raw)=>{for(const names of Object.values(sectionNames)){const index=names.indexOf(raw);if(index>=0)return index;}const fromCatalog=sectionNames.tr.indexOf(catalogDefaults[id]?.[1]);return fromCatalog>=0?fromCatalog:(sectionFallback[id]??4);};
  const iconFor=id=>id==='home'?'⌂':catalogDefaults[id]?.[0]||iconFallback[id]||id.replace(/^next/,'').slice(0,2).toUpperCase();
  const nativeIds=new Set(['nextcode','nextdeveloper','nextcontribution','nextledger']);
  const idOf=link=>(new URL(link.href,location.href).pathname.split('/').filter(Boolean)[0]||'home').toLowerCase();
  const svg=(view,body)=>'<svg width="18" height="18" viewBox="'+view+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
  const paintToggle=(button,collapsed)=>{button.innerHTML=svg('0 0 24 24','<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/><polyline points="'+(collapsed?'13 9 16 12 13 15':'15 9 12 12 15 15')+'"/>');button.setAttribute('aria-pressed',String(collapsed));button.title=navWords()[collapsed?3:2];button.setAttribute('aria-label',button.title);};
  const makeBrand=(moduleId,title,link)=>{link.className='nd-active-app-brand';link.href='/'+moduleId+'/';link.replaceChildren();const badge=document.createElement('span');badge.className='nd-active-app-badge';badge.setAttribute('aria-hidden','true');badge.textContent=iconFor(moduleId);const copy=document.createElement('span');copy.className='nd-active-app-copy';const section=document.createElement('small');copy.append(title,section);link.append(badge,copy);return {link,badge,section};};
  const mountMenu=({sidebar,nav,moduleId,identity,existingFilter})=>{
    sidebar.classList.add('nd-sidebar');sidebar.classList.remove('nl-sidebar');nav.classList.add('nd-sidebar__nav');nav.classList.remove('sidebar-nav');
    const search=document.createElement('div');search.className='nd-sidebar__search';
    const wrap=document.createElement('div');wrap.className='nd-sidebar__search-wrap';
    wrap.innerHTML='<svg class="nd-sidebar__search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
    const filter=existingFilter||document.createElement('input');filter.type='text';filter.className='nd-sidebar__input nd-native-filter';
    const clear=document.createElement('button');clear.type='button';clear.className='nd-sidebar__search-clear';clear.textContent='✕';clear.setAttribute('aria-label','Clear search');clear.hidden=true;wrap.append(filter,clear);search.append(wrap);nav.before(search);
    const empty=document.createElement('div');empty.className='nd-sidebar__empty';empty.hidden=true;
    const translate=()=>{const w=navWords();filter.placeholder=w[0];filter.setAttribute('aria-label',w[0]);sidebar.setAttribute('aria-label',w[5]);nav.setAttribute('aria-label',w[5]);empty.textContent=w[6];};
    const updateSearch=()=>{search.hidden=prefs().showSidebarSearch===false;};
    const applyFilter=()=>{const q=filter.value.trim().toLocaleLowerCase();let visible=0;for(const group of nav.querySelectorAll('.nd-nav-group')){let matches=0;for(const link of group.querySelectorAll('a')){const id=idOf(link);const matchesSearch=!q||[id,link.textContent,link.title,link.dataset.ndSection].some(v=>String(v||'').toLocaleLowerCase().includes(q));link.hidden=!matchesSearch;if(matchesSearch)matches++;}group.hidden=!matches;visible+=matches;}clear.hidden=!filter.value;empty.hidden=visible>0||!q;};
    clear.addEventListener('click',()=>{filter.value='';applyFilter();filter.focus();});filter.addEventListener('input',applyFilter);
    const observer=new MutationObserver(()=>syncLinks());let rebuilding=false;
    const makeLink=(id,label)=>{const link=document.createElement('a');link.href='/'+id;link.textContent=label;return link;};
    const syncLinks=()=>{
      if(rebuilding)return;rebuilding=true;observer.disconnect();translate();updateSearch();
      const links=new Map();let currentHeading='';
      for(const element of nav.querySelectorAll('h2,a')){if(element.tagName==='H2'){currentHeading=element.textContent.trim();continue;}if(element.dataset.ndPinCopy)continue;const id=idOf(element);if(links.has(id))continue;const label=element.querySelector('.nd-nav-item__label,.nav-label')?.textContent.trim()||element.textContent.trim();const badge=element.querySelector('.nd-nav-item__badge,.nav-icon')?.textContent.trim()||iconFor(id);const raw=element.dataset.ndSection||element.closest('section')?.querySelector('h2')?.textContent.trim()||currentHeading;const idx=sectionIndex(id,raw);links.set(id,{link:element,label,badge,idx});}
      if(links.size){
        for(const [id,label] of [['home','NextLife'],['nextsupport','NextSupport'],['nextdesign','NextDesign']])if(!links.has(id))links.set(id,{link:makeLink(id,label),label,badge:iconFor(id),idx:sectionIndex(id,'')});
        const home=links.get('home');home.label='NextLife';home.badge='⌂';
        const design=links.get('nextdesign');design.label='NextDesign';design.badge='ND';
        let ids=['nextvoice','nextorg','nextdeveloper'];try{const stored=JSON.parse(localStorage.getItem('nd_pinned_modules_v1'));if(Array.isArray(stored))ids=stored;}catch{}
        const pins=new Set(ids);const p=prefs();
        for(const [id,item] of links){const {link,label,badge,idx}=item;if(nativeIds.has(id))link.href='/'+id+'/';link.classList.add('nd-nav-item');link.classList.remove('active');link.classList.toggle('nd-nav-item--active',id===moduleId);link.dataset.ndSection=sectionNames.tr[idx];link.setAttribute('aria-label',label);if(id===moduleId)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
          const icon=document.createElement('span');icon.className='nd-nav-item__badge';icon.setAttribute('aria-hidden','true');icon.textContent=badge;icon.classList.toggle('nd-nav-item__badge--home',id==='home');icon.classList.toggle('nd-nav-item__badge--accent',id==='nextdesign');icon.classList.toggle('nd-nav-item__badge--starred',pins.has(id)&&id!=='home'&&id!=='nextdesign');
          const text=document.createElement('span');text.className='nd-nav-item__label';text.textContent=label;link.replaceChildren(icon,text);
        }
        const active=links.get(moduleId);identity.badge.textContent=active?.badge||iconFor(moduleId);identity.section.textContent=languageSections()[active?.idx??sectionIndex(moduleId,'')];
        nav.replaceChildren();
        const appendGroup=(heading,items)=>{if(!items.length)return;const group=document.createElement('div');group.className='nd-nav-group';if(heading){const h=document.createElement('div');h.className='nd-nav-group__title';h.textContent=heading;group.append(h);}group.append(...items);nav.append(group);};
        appendGroup('', ['home','nextsupport','nextdesign'].map(id=>links.get(id).link));
        if(p.showPinnedSection!==false)appendGroup(navWords()[1],[...links].filter(([id])=>pins.has(id)).map(([,item])=>{const copy=item.link.cloneNode(true);copy.dataset.ndPinCopy='1';const star=document.createElement('span');star.className='nd-nav-item__star';star.setAttribute('aria-hidden','true');star.textContent='★';copy.append(star);return copy;}));
        for(let index=0;index<6;index++)appendGroup(languageSections()[index],[...links].filter(([id,item])=>item.idx===index&&!['home','nextsupport','nextdesign'].includes(id)).sort(([,a],[,b])=>a.label.localeCompare(b.label)).map(([,item])=>item.link));
        nav.append(empty);
      }else{identity.section.textContent=languageSections()[sectionIndex(moduleId,'')];}
      applyFilter();rebuilding=false;observer.observe(nav,{childList:true,subtree:true});
    };
    syncLinks();new MutationObserver(syncLinks).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.addEventListener('storage',event=>{if(['nd_theme_preferences_v3','nd_pinned_modules_v1'].includes(event.key))syncLinks();});
    return {syncLinks};
  };
  // Forgejo supplies its own repository pages and mobile toggle; only adapt its navigation.
  const adaptNextCode=()=>{
    const sidebar=document.querySelector('#nd-code-sidebar');if(!sidebar)return false;if(sidebar.dataset.ndAdapted)return true;
    const nav=sidebar.querySelector('nav');const link=sidebar.querySelector('.nd-code-brand');if(!nav||!link)return false;sidebar.dataset.ndAdapted='1';
    const header=document.createElement('div');header.className='nd-sidebar__brand';const title=document.createElement('strong');title.textContent='NextCode';const oldTitle=sidebar.querySelector(':scope > strong');if(oldTitle)oldTitle.remove();
    const identity=makeBrand('nextcode',title,link);const toggle=document.createElement('button');toggle.type='button';toggle.className='nd-sidebar__collapse-btn';header.append(link,toggle);sidebar.prepend(header);
    const applyCollapse=()=>{const collapsed=!isMobile()&&collapsedPref();document.body.classList.toggle('nd-shell--collapsed',collapsed);paintToggle(toggle,collapsed);};
    toggle.addEventListener('click',()=>{writeCollapsed(!collapsedPref());applyCollapse();});window.addEventListener('resize',applyCollapse);window.addEventListener('storage',e=>{if(e.key==='nd_theme_preferences_v3')applyCollapse();});new MutationObserver(applyCollapse).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});applyCollapse();
    mountMenu({sidebar,nav,moduleId:'nextcode',identity,existingFilter:sidebar.querySelector(':scope > input')});
    return true;
  };
  if(location.pathname.split('/').filter(Boolean)[0]==='nextcode'){
    if(!adaptNextCode()){const observer=new MutationObserver(()=>{if(adaptNextCode())observer.disconnect();});observer.observe(document.body,{childList:true,subtree:true});}return;
  }

  const shell=document.querySelector('.nl-shell'),sidebar=document.querySelector('#nl-sidebar'),header=document.querySelector('.nl-topbar'),content=document.querySelector('.nl-content'),toggle=document.querySelector('#sidebar-toggle');
  if(!shell||!sidebar||!header||!content||!toggle||shell.dataset.ndAdapted)return;
  shell.dataset.ndAdapted='true';shell.classList.add('nd-shell','nd-native-shell');header.classList.add('nd-topbar','nd-topbar--centered');header.classList.remove('nl-topbar');content.classList.add('nd-main');
  const workspace=document.createElement('div');workspace.className='nd-workspace';const brand=document.createElement('div');brand.className='nd-sidebar__brand';
  const title=document.createElement('strong');title.textContent=document.querySelector('h1')?.textContent.trim()||'NextLife';
  const pathModule=location.pathname.split('/').filter(Boolean)[0];const moduleId=['nextdeveloper','nextcontribution','nextledger'].includes(pathModule)?pathModule:title.textContent.trim().toLowerCase();
  const identity=makeBrand(moduleId,title,document.createElement('a'));toggle.classList.remove('icon-button','menu-toggle');toggle.classList.add('nd-sidebar__collapse-btn');brand.append(identity.link,toggle);sidebar.prepend(brand);
  const nav=sidebar.querySelector('nav');if(nav)mountMenu({sidebar,nav,moduleId,identity});
  const backdrop=document.querySelector('#sidebar-backdrop');if(backdrop)backdrop.classList.add('nd-mobile-backdrop');const oldBody=shell.querySelector('.nl-shell-body');
  workspace.append(header,content);shell.append(sidebar,workspace);if(backdrop)shell.append(backdrop);if(oldBody&&!oldBody.children.length)oldBody.remove();
  const mobile=document.createElement('button');mobile.type='button';mobile.className='nd-btn nd-btn--ghost nd-btn--icon nd-mobile-menu-btn nd-native-mobile-toggle';mobile.innerHTML='<span aria-hidden="true">☰</span>';mobile.setAttribute('aria-controls',sidebar.id);mobile.setAttribute('aria-expanded','false');
  const start=document.createElement('div');start.className='nd-topbar__start nd-native-topbar-start';start.append(mobile);header.prepend(start);
  const logoLink=header.querySelector('#portal-home-link');
  if(logoLink){logoLink.classList.remove('topbar-brand');logoLink.classList.add('nd-center-logo-link');logoLink.querySelector('#brand-logo')?.classList.add('nd-center-logo');const center=document.createElement('div');center.className='nd-topbar__center';logoLink.before(center);center.append(logoLink);}
  header.querySelector('.top-actions')?.classList.add('nd-topbar__end');
  const applyCollapse=()=>{const collapsed=!isMobile()&&collapsedPref();shell.classList.toggle('nd-shell--collapsed',collapsed);sidebar.classList.toggle('collapsed',collapsed);paintToggle(toggle,collapsed);mobile.setAttribute('aria-label',navWords()[4]);};
  const close=()=>{shell.classList.remove('nd-shell--mobile-open');sidebar.classList.remove('open');mobile.setAttribute('aria-expanded','false');if(backdrop)backdrop.classList.add('hidden');};
  const switchMenu=event=>{event.preventDefault();event.stopImmediatePropagation();if(isMobile()){applyCollapse();const open=!shell.classList.contains('nd-shell--mobile-open');shell.classList.toggle('nd-shell--mobile-open',open);sidebar.classList.toggle('open',open);mobile.setAttribute('aria-expanded',String(open));if(backdrop)backdrop.classList.toggle('hidden',!open);}else{writeCollapsed(!collapsedPref());applyCollapse();}};
  toggle.addEventListener('click',switchMenu,true);mobile.addEventListener('click',switchMenu);if(backdrop)backdrop.addEventListener('click',close,true);document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
  window.addEventListener('resize',()=>{applyCollapse();if(!isMobile())close();});window.addEventListener('storage',e=>{if(e.key==='nd_theme_preferences_v3')applyCollapse();});new MutationObserver(applyCollapse).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});applyCollapse();
  const switcher=header.querySelector('.language-switcher');
  if(switcher){const select=document.createElement('select');select.className='nd-lang-select nd-native-language';select.setAttribute('aria-label','Language');for(const [code,label] of [['tr','Türkçe'],['en','English'],['de','Deutsch'],['ar','العربية']]){const option=document.createElement('option');option.value=code;option.textContent=label;select.append(option);}select.value=document.documentElement.lang||'en';select.addEventListener('change',()=>switcher.querySelector('[data-lang="'+select.value+'"]')?.click());switcher.hidden=true;const combo=document.createElement('label');combo.className='nd-lang-combobox';const globe=document.createElement('span');globe.setAttribute('aria-hidden','true');globe.textContent='🌐';combo.append(globe,select);start.append(combo);new MutationObserver(()=>{select.value=document.documentElement.lang||'en';}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
  const auth=header.querySelector('#auth-controls');
  const profileWords={tr:{language:'Dil seçimi',theme:'Açık / Koyu tema değiştir',account:'Hesabım',design:'Görünüm ayarları'},en:{language:'Language selection',theme:'Toggle light / dark theme',account:'My account',design:'Appearance settings'},de:{language:'Sprachauswahl',theme:'Hell / Dunkel wechseln',account:'Mein Konto',design:'Darstellung'},ar:{language:'اختيار اللغة',theme:'تبديل المظهر',account:'حسابي',design:'إعدادات المظهر'}};
  const words=()=>profileWords[document.documentElement.lang]||profileWords.en;
  const select=header.querySelector('.nd-native-language');
  const localize=()=>{if(select)select.setAttribute('aria-label',words().language);};localize();
  const actions=header.querySelector('.top-actions');
  const themeButton=document.createElement('button');themeButton.type='button';themeButton.className='nd-btn nd-btn--ghost nd-btn--icon nd-btn--sm nd-native-theme-toggle';
  const updateTheme=()=>{themeButton.textContent=document.documentElement.getAttribute('data-nd-mode')==='dark'?'☀':'☾';themeButton.setAttribute('aria-label',words().theme);};updateTheme();
  themeButton.addEventListener('click',()=>{let settings={};try{settings=JSON.parse(localStorage.getItem('nd_theme_preferences_v3')||'{}')||{};}catch{}const mode=document.documentElement.getAttribute('data-nd-mode')==='dark'?'light':'dark';document.documentElement.setAttribute('data-nd-mode',mode);try{localStorage.setItem('nd_theme_preferences_v3',JSON.stringify({...settings,mode}));}catch{}updateTheme();});
  if(actions){actions.insertBefore(themeButton,auth);const notifications=document.createElement('a');notifications.href='/nextnotify';notifications.className='nd-btn nd-btn--ghost nd-btn--icon nd-btn--sm nd-notify-btn nd-native-notifications';notifications.textContent='🔔';notifications.setAttribute('aria-label',document.documentElement.lang==='tr'?'Bildirimler':'Notifications');actions.insertBefore(notifications,auth);}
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

/* Shared workspace chrome control. */
(() => {
  const src = document.currentScript?.src;
  if (!src || document.querySelector('script[data-nd-back-to-top-script]')) return;
  const tag = document.createElement('script');
  tag.src = new URL('back-to-top.js?v=1', src).href;
  tag.dataset.ndBackToTopScript = '';
  document.head.append(tag);
  const workspaceHeader = document.createElement('script');
  workspaceHeader.src = new URL('native-workspace-header.js?v=5', src).href;
  document.head.append(workspaceHeader);
})();

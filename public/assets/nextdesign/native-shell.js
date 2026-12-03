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
  const syncLinks=()=>{for(const link of sidebar.querySelectorAll('nav a')){link.classList.add('nd-nav-item');if(link.classList.contains('active'))link.classList.add('nd-nav-item--active');}};
  syncLinks();if(nav)new MutationObserver(syncLinks).observe(nav,{childList:true,subtree:true});
})();

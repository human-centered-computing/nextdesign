/* Shared preferences and safe theme tokens for native applications and Forgejo. */
(() => {
  const script = document.currentScript;
  const base = script?.dataset?.ndThemeBase === '/assets/nextdesign/' ? '/assets/nextdesign/' : 'assets/nextdesign/';
  const sheet = script?.dataset?.ndThemeStylesheet === 'forgejo.css' ? 'forgejo.css' : 'native-shell.css';
  const local = document.createElement('link'); local.rel='stylesheet'; local.href=base+sheet;
  document.head.appendChild(local);
  const root = document.documentElement;
  const attributes = {
    mode:['light','dark','high-contrast'], brand:['nextlife','anatolia','civic','cobalt','plum','slate','custom'],
    density:['comfortable','compact'], sidebarStyle:['dark','brand','light'], sidebarPosition:['start','end'],
    topbarStyle:['glass','solid','tinted'], surfaceStyle:['bordered','elevated','flat']
  };
  const names={mode:'mode',brand:'brand',density:'density',sidebarStyle:'sidebar-style',sidebarPosition:'sidebar-pos',topbarStyle:'topbar-style',surfaceStyle:'surface'};
  const applyPreferences=()=>{
    let config={}; try{config=JSON.parse(localStorage.getItem('nd_theme_preferences_v3') || '{}') || {};}catch{}
    for(const [key,allowed] of Object.entries(attributes)) if(allowed.includes(config[key])) root.setAttribute('data-nd-'+names[key],config[key]);
    for(const [key,variable,min,max] of [['sidebarWidthPx','--nd-sidebar-w',220,360],['topbarHeightPx','--nd-topbar-h',52,96],['logoHeightPx','--nd-logo-h',24,64],['fontSizePx','--nd-font-size-base',12,20]]) {
      if(typeof config[key]==='number' && Number.isFinite(config[key]))root.style.setProperty(variable,Math.min(max,Math.max(min,config[key]))+'px');
    }
    for(const [key,variable] of [['customBg','--nd-bg'],['customSurface','--nd-surface'],['starColor','--nd-star-color']])if(/^#[0-9a-f]{6}$/i.test(config[key] || ''))root.style.setProperty(variable,config[key]);
    if(config.brand==='custom')for(const [key,variable] of [['customPrimary','--nd-primary'],['customSidebar','--nd-sidebar-bg'],['customAccent','--nd-sidebar-active-accent']])if(/^#[0-9a-f]{6}$/i.test(config[key] || ''))root.style.setProperty(variable,config[key]);
    root.setAttribute('data-nd-reduced-motion',config.reducedMotion===true?'true':'false');
    root.setAttribute('data-nd-strong-focus',config.strongFocus===false?'false':'true');
  };
  const bridge=document.createElement('style');
  bridge.textContent=':root { --nl-primary:var(--nd-primary); --nl-primary-strong:var(--nd-primary-hover,var(--nd-primary)); --nl-secondary:var(--nd-secondary); --nl-bg:var(--nd-bg); --nl-surface:var(--nd-surface); --nl-soft:var(--nd-bg-subtle,var(--nd-bg)); --nl-text:var(--nd-text); --nl-muted:var(--nd-text-muted); --nl-border:var(--nd-border); }';
  document.head.appendChild(bridge); applyPreferences();
  window.addEventListener('storage',event=>{if(event.key==='nd_theme_preferences_v3')applyPreferences();});
  const contributionsFooter = () => {
    const id = window.location.pathname.split('/')[1];
    if (!['nextdeveloper','nextcontribution','nextledger','nextcode'].includes(id) || document.querySelector('[data-nd-module-contributions]')) return;
    const labels = {en:'Contributions',tr:'Katkılar',de:'Beiträge',ar:'المساهمات'};
    const link = document.createElement('a');
    link.href = '/module-contributions/' + id;
    link.dataset.ndModuleContributions = 'true';
    link.className = 'nd-footer__link';
    const updateLabel = () => {
      let saved; try { saved = localStorage.getItem('nd_lang_v1'); } catch {}
      const lang = document.documentElement.lang.toLowerCase().split('-')[0];
      link.textContent = labels[lang] || labels[saved] || labels.en;
    };
    const footer = document.querySelector('footer') || document.createElement('footer');
    if (!footer.isConnected) { footer.className = 'nd-native-contributions-footer'; document.body.append(footer); }
    footer.append(link); updateLabel();
    new MutationObserver(updateLabel).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', contributionsFooter, {once:true}); else contributionsFooter();
  fetch('/api/nextdesign/theme',{cache:'no-store',credentials:'omit'})
    .then(response=>{if(!response.ok)throw new Error('Theme unavailable');return response.json();})
    .then(manifest=>{
      if(manifest.provider!=='nextdesign')return;
      const entries=Object.entries(manifest.cssVariables || {}).filter(([key,value])=>/^--nd-[a-z0-9-]+$/i.test(key)&&typeof value==='string'&&!/[{};<>]|url\s*\(|@import/i.test(value));
      const style=document.createElement('style');style.textContent=':root {'+entries.map(([key,value])=>key+':'+value).join(';')+'}';document.head.appendChild(style);applyPreferences();
    }).catch(()=>{/* Bundled design remains available when the provider is offline. */});
  // The same descriptions as the central Angular menu, including native app sidebars.
  const hintStyle=document.createElement('style');
  hintStyle.textContent='.nd-native-menu-tooltip{position:fixed;z-index:10000;box-sizing:border-box;max-width:min(280px,calc(100vw - 24px));padding:9px 12px;border-radius:8px;background:var(--nd-text,#18202a);color:var(--nd-surface,#fff);font:12px/1.5 system-ui,sans-serif;box-shadow:0 4px 16px #0003;overflow-wrap:anywhere}.nd-native-menu-tooltip[hidden]{display:none}';
  document.head.appendChild(hintStyle);
  fetch(base+'menu-hints.json',{credentials:'same-origin'}).then(response=>{
    if(!response.ok)throw new Error('Menu descriptions unavailable');return response.json();
  }).then(hints=>{
    if(!hints.en||!hints.tr)return;
    const tip=document.createElement('div');tip.id='nd-native-menu-tooltip';tip.className='nd-native-menu-tooltip';tip.setAttribute('role','tooltip');tip.hidden=true;document.body.appendChild(tip);
    let active=null,timer;
    const hide=()=>{clearTimeout(timer);tip.hidden=true;if(active){const ids=(active.getAttribute('aria-describedby')||'').split(' ').filter(id=>id&&id!==tip.id);if(ids.length)active.setAttribute('aria-describedby',ids.join(' '));else active.removeAttribute('aria-describedby');}active=null;};
    const linkAt=target=>target instanceof Element?target.closest('.nd-sidebar__nav a, #nd-code-sidebar nav a'):null;
    const show=link=>{
      if(active===link)return;hide();
      const id=new URL(link.href,location.href).pathname.split('/').filter(Boolean)[0]||'home';
      const lang=document.documentElement.lang.split('-')[0];const text=hints[lang]?.[id]||hints.en[id];if(typeof text!=='string'||!text)return;
      active=link;link.removeAttribute('title');link.setAttribute('aria-description',text);
      timer=setTimeout(()=>{
        if(!active?.isConnected){hide();return;}
        tip.textContent=text;tip.dir=lang==='ar'?'rtl':'ltr';tip.hidden=false;
        const rect=active.getBoundingClientRect(),width=tip.offsetWidth,height=tip.offsetHeight;
        const left=rect.right+10+width<=innerWidth-12?rect.right+10:rect.left-width-10;
        tip.style.left=Math.max(12,Math.min(left,innerWidth-width-12))+'px';
        tip.style.top=Math.max(12,Math.min(rect.top+(rect.height-height)/2,innerHeight-height-12))+'px';
        const ids=new Set((active.getAttribute('aria-describedby')||'').split(' ').filter(Boolean));ids.add(tip.id);active.setAttribute('aria-describedby',[...ids].join(' '));
      },350);
    };
    document.addEventListener('mouseover',event=>{const link=linkAt(event.target);if(link)show(link);});
    document.addEventListener('mouseout',event=>{if(active?.contains(event.target)&&!active.contains(event.relatedTarget)&&!tip.contains(event.relatedTarget))hide();});
    tip.addEventListener('mouseleave',hide);
    document.addEventListener('focusin',event=>{const link=linkAt(event.target);if(link)show(link);else hide();});
    document.addEventListener('focusout',event=>{if(event.target===active)hide();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape')hide();});
    document.addEventListener('click',hide);window.addEventListener('resize',hide);document.addEventListener('scroll',hide,true);
    new MutationObserver(hide).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }).catch(()=>{/* Navigation remains usable if descriptions are unavailable. */});
})();

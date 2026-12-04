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
})();

/* Shared preferences and safe theme tokens for native applications and Forgejo. */
(() => {
  const script = document.currentScript;
  const base = script?.dataset?.ndThemeBase === '/assets/nextdesign/' ? '/assets/nextdesign/' : 'assets/nextdesign/';
  const sheet = script?.dataset?.ndThemeStylesheet === 'forgejo.css' ? 'forgejo.css' : 'native-shell.css';
  const local = document.createElement('link'); local.rel='stylesheet'; local.href=base+sheet+'?v=3';
  document.head.appendChild(local);
  // Reuse the shared NextLife mark in browser tabs, including NextCode.
  const icon=document.createElement('link');icon.rel='icon';icon.type='image/svg+xml';
  icon.href='/assets/logos/nextlife-mark.svg';
  for(const previous of document.head.querySelectorAll('link[rel~="icon"]'))previous.remove();
  document.head.appendChild(icon);
  // Forgejo mounts its native controls first; the same adapter then standardizes the sidebar.
  if(location.pathname.split('/').filter(Boolean)[0]==='nextcode'){
    const navigation=document.createElement('script');navigation.src='/assets/nextdesign/native-shell.js?v=3';document.head.appendChild(navigation);
  }
  const root = document.documentElement;
  const attributes = {
    mode:['light','dark','twilight','high-contrast'], brand:['nextlife','anatolia','civic','cobalt','plum','slate','lumen','terracotta','tidal','orchid','custom'],
    density:['comfortable','compact'], sidebarStyle:['dark','brand','light'], sidebarPosition:['start','end'],
    topbarStyle:['glass','solid','tinted'], surfaceStyle:['bordered','elevated','flat']
  };
  const names={mode:'mode',brand:'brand',density:'density',sidebarStyle:'sidebar-style',sidebarPosition:'sidebar-pos',topbarStyle:'topbar-style',surfaceStyle:'surface'};
  function applyTopbarFinish(config) {
    const style=root.getAttribute('data-nd-topbar-style') || 'glass';
    const mode=root.getAttribute('data-nd-mode') || 'light';
    const min=mode==='light'?62:72;
    const read=(map, fallback, lower)=> {
      const value=map && typeof map==='object' && Object.hasOwn(map,style) ? map[style] : undefined;
      return typeof value==='number' && Number.isFinite(value) ? Math.round(Math.max(lower,Math.min(100,value))) : fallback;
    };
    root.style.setProperty('--bar-opacity',read(config.topbarOpacity,style==='glass'?min:100,min)+'%');
    root.style.setProperty('--bar-tone',String(style==='glass'?50:read(config.topbarTone,50,0)));
  }
  const readPreferences=()=>{
    try{return JSON.parse(localStorage.getItem('nd_theme_preferences_v3') || '{}') || {};}catch{return {};}
  };
  const applyPreferences=()=>{
    const config=readPreferences();
    for(const [key,allowed] of Object.entries(attributes)) if(allowed.includes(config[key])) root.setAttribute('data-nd-'+names[key],config[key]);
    for(const [key,value] of [['mode','light'],['brand','nextlife'],['topbar-style','glass']]) {
      if(!root.hasAttribute('data-nd-'+key))root.setAttribute('data-nd-'+key,value);
    }
    applyTopbarFinish(config);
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
  new MutationObserver(()=>applyTopbarFinish(readPreferences())).observe(root,{attributes:true,attributeFilter:['data-nd-mode','data-nd-topbar-style']});
  const sharedFooter = () => {
    const moduleId=location.pathname.split('/').filter(Boolean)[0];
    if(!['nextdeveloper','nextcontribution','nextledger','nextcode'].includes(moduleId))return;
    const workspace=document.querySelector('.nd-native-shell > .nd-workspace');
    const existing=document.querySelector('.nd-footer--standard');
    // A native shell may mount after the theme script, including when a deferred script loads late.
    if(existing){if(workspace&&existing.parentElement!==workspace)workspace.append(existing);return;}
    // Common NextDesign footer; native product forms and original handlers are untouched.
    const footerTemplate=document.createElement('template');
    footerTemplate.innerHTML=`<footer class="nd-footer nd-footer--standard" aria-label="NextLife">
    <div class="nd-footer__inner">
      <div class="nd-footer__main">
        <div class="nd-footer__brand">
          <!-- NextLife Harran icon provided by the project founder. -->
          <div class="nd-footer__logo-wrap"><img class="nd-footer__logo" src="/assets/logos/nextlife-mark.svg" alt="NextLife" width="480" height="480"></div>
          <span class="nd-footer__field" data-nd-footer-i="field">Human-Centered Computing</span>
        </div>
  
        <div class="nd-footer__credit">
          <span class="nd-footer__eyebrow" data-nd-footer-i="credit">Project leadership</span>
          <strong><a class="nd-footer__founder" href="https://muratdelen.com" target="_blank" rel="noopener noreferrer"><bdi>Murat Delen</bdi></a></strong>
          <span class="nd-footer__role" data-nd-footer-i="role">Founder &amp; Human-Centered Transformation Architect</span>
        </div>
  
        <div class="nd-footer__group nd-footer__ecosystem">
          <span class="nd-footer__eyebrow" data-nd-footer-i="ecosystem">Ecosystem</span>
          <nav class="nd-footer__links" aria-label="Ecosystem" data-nd-footer-nav="ecosystem">
          <a class="nd-footer__link" href="https://github.com/human-centered-computing" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></svg><span>GitHub</span><span class="nd-footer__external" aria-hidden="true">↗</span></a>
          <a class="nd-footer__link" href="https://github.com/human-centered-computing/nextagora" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.7-.8L3 21l1.8-5.8A8.5 8.5 0 1 1 21 11.5z"/><path d="M8 11h8M8 15h5"/></svg><span>NextAgora</span><span class="nd-footer__external" aria-hidden="true">↗</span></a>
          <a class="nd-footer__link" href="https://human-centered-computing.github.io/human-centered-universe" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/></svg><span>Human-Centered Universe</span><span class="nd-footer__external" aria-hidden="true">↗</span></a>
          </nav>
        </div>

        <div class="nd-footer__group nd-footer__resources">
          <span class="nd-footer__eyebrow" data-nd-footer-i="resources">Resources</span>
          <nav class="nd-footer__links" aria-label="Resources" data-nd-footer-nav="resources">
          <a class="nd-footer__link" href="https://nextlife.harran.edu.tr/nextsupport"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6C8 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2zm0 0v15"/></svg><span data-nd-footer-i="docs">Technical Support</span></a>
          <a class="nd-footer__link" data-nextsupport-online="true"><span data-nd-footer-i="aiSupport">Ask AI</span></a>
          <a class="nd-footer__link" href="https://nextlife.harran.edu.tr/NextEthics"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3z"/><path d="m9 12 2 2 4-4"/></svg><span data-nd-footer-i="privacy">Privacy</span></a>
          <a hidden class="nd-footer__link nd-footer__contributions" data-nd-module-contributions="true"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v5m0 0H5v5m7-5h7v5"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/></svg><span data-nd-footer-i="contributions">Contributions</span></a>
          <a hidden class="nd-footer__link nd-footer__impact" data-nd-module-results="true"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8z"/><path d="M3 11h5l2-3 3 6 2-3h6"/></svg><span data-nd-footer-i="humanImpact">Human Impact</span></a>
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
      "ecosystem": "Ecosystem",
      "docs": "Technical Support",
      "aiSupport": "Ask AI",
      "privacy": "Privacy",
      "mission": "Built with humans and AI, for humanity.",
      "contributions": "Contributions",
      "humanImpact": "Human Impact",
      "navigation": "Footer links"
    },
    "tr": {
      "field": "İnsan Merkezli Bilişim",
      "credit": "Proje liderliği",
      "role": "Kurucu ve İnsan Merkezli Dönüşüm Mimarı",
      "resources": "Kaynaklar",
      "ecosystem": "Ekosistem",
      "docs": "Teknik Destek",
      "aiSupport": "Yapay zekâya sor",
      "privacy": "Gizlilik",
      "mission": "İnsanlık için, insan ve yapay zekâ iş birliğiyle geliştirildi.",
      "contributions": "Katkılar",
      "humanImpact": "İnsana Etkisi",
      "navigation": "Alt bilgi bağlantıları"
    },
    "de": {
      "field": "Menschenzentrierte Informatik",
      "credit": "Projektleitung",
      "role": "Gründer und Architekt für menschenzentrierte Transformation",
      "resources": "Ressourcen",
      "ecosystem": "Ökosystem",
      "docs": "Technischer Support",
      "aiSupport": "KI fragen",
      "privacy": "Datenschutz",
      "mission": "Von Menschen und KI gemeinsam entwickelt – für die Menschheit.",
      "contributions": "Beiträge",
      "humanImpact": "Auswirkungen auf Menschen",
      "navigation": "Fußzeilenlinks"
    },
    "ar": {
      "field": "الحوسبة المتمحورة حول الإنسان",
      "credit": "قيادة المشروع",
      "role": "المؤسس ومهندس التحول المتمحور حول الإنسان",
      "resources": "الموارد",
      "ecosystem": "المنظومة",
      "docs": "الدعم الفني",
      "aiSupport": "اسأل الذكاء الاصطناعي",
      "privacy": "الخصوصية",
      "mission": "طُوّر بتعاون الإنسان والذكاء الاصطناعي من أجل الإنسانية.",
      "contributions": "المساهمات",
      "humanImpact": "الأثر على الإنسان",
      "navigation": "روابط تذييل الصفحة"
    }
  };
    const legacyContribution=document.querySelector('[data-nd-module-contributions]');
    const contribution=footer.querySelector('[data-nd-module-contributions]');
    const impact=footer.querySelector('[data-nd-module-results]');
    const currentModule=location.pathname.split('/').filter(Boolean)[0];
    footer.querySelector('[data-nextsupport-online]').href='https://nextlife.harran.edu.tr/nextsupport?help=new&module='+encodeURIComponent(currentModule);
    footer.querySelector('[data-nd-footer-i="docs"]').closest('a').href='https://nextlife.harran.edu.tr/nextsupport/'+encodeURIComponent(currentModule);
    if(['nextdeveloper','nextcontribution','nextledger','nextcode'].includes(currentModule)){
      contribution.href='/module-contributions/'+currentModule;contribution.hidden=false;
      impact.href='/module-results/'+currentModule;impact.hidden=false;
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
      for(const group of footer.querySelectorAll('[data-nd-footer-nav]'))group.setAttribute('aria-label',copy[group.dataset.ndFooterNav]);
      let preferences={};try{preferences=JSON.parse(localStorage.getItem('nd_theme_preferences_v3')||'{}')||{};}catch{}
      footer.hidden=preferences.showFooter===false;
    };
    // Native shells own their workspace; Forgejo retains its existing legal footer.
    if(workspace)workspace.append(footer);
    else {
      const platformFooter=[...document.querySelectorAll('footer:not(.nd-footer--standard)')].find(element=>!element.closest('aside,#nd-code-sidebar,.nd-sidebar'));
      if(platformFooter)platformFooter.after(footer);else document.body.append(footer);
    }
    syncFooter();
    new MutationObserver(syncFooter).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.addEventListener('storage',event=>{if(event.key==='nd_theme_preferences_v3')syncFooter();});
  
    };
  document.addEventListener('nd:native-shell-ready',sharedFooter);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sharedFooter,{once:true});else sharedFooter();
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

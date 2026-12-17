(() => {
  'use strict';
  if (location.hostname !== 'nextlife.localhost' || location.pathname !== '/' || location.hash) return;
  const asset = '/assets/nextlife-opening/';
  const url = new URL(location.href);
  const preview = url.searchParams.get('intro') === '1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const copy = {
    tr:['Animasyonu izle','Kapat'], en:['Watch animation','Close'],
    de:['Animation ansehen','Schließen'], ar:['شاهد الحركة','إغلاق'],
    ku:['Anîmasyonê temaşe bike','Bigire'], es:['Ver animación','Cerrar'],
    'zh-CN':['观看动画','关闭'], ja:['アニメーションを見る','閉じる']
  };
  const locale = () => {
    const tag = document.documentElement.lang.toLowerCase().replaceAll('_','-');
    const first = tag.split('-')[0];
    const code = first === 'zh' ? 'zh-CN' : first === 'kmr' ? 'ku' : first;
    return Object.hasOwn(copy,code) ? code : 'en';
  };
  let opening = false;
  let playback = 0;
  function installPlayButton() {
    function mountButton() {
      const actions = document.querySelector('.landing-scene--entry .framework-actions');
      if (!actions) return false;
      if (actions.querySelector('.nl-opening-play')) return true;
      const link = document.createElement('a');
      link.className = 'framework-button outline nl-opening-play';
      for (const attr of actions.firstElementChild?.getAttributeNames() || []) {
        if (attr.startsWith('_ngcontent-')) link.setAttribute(attr,'');
      }
      const icon = document.createElement('span');
      icon.textContent = '▶';
      icon.setAttribute('aria-hidden','true');
      const label = document.createElement('span');
      const update = () => { label.textContent = copy[locale()][0]; };
      const destination = new URL(location.href);
      destination.searchParams.set('intro','1');
      link.href = destination.pathname + destination.search;
      link.addEventListener('click',(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (reduced.matches) return;
        event.preventDefault();
        launch(true,link);
      });
      link.append(icon,label);
      actions.append(link);
      update();
      new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
      return true;
    }
    if (mountButton()) return;
    const observer = new MutationObserver(() => { if (mountButton()) observer.disconnect(); });
    observer.observe(document.body,{childList:true,subtree:true});
    setTimeout(() => observer.disconnect(),12000);
  }

  function launch(playMusic,trigger) {
    if (opening || location.pathname !== '/' || reduced.matches) return;
    opening = true;
    const audio = playMusic ? new Audio(asset+'nextlife-opening-music.mp3?v=8') : null;
    if (audio) {
      audio.preload = 'auto';
      audio.volume = .77;
      audio.play().catch(() => {}); // Keep the animation usable if a browser blocks sound.
    }
    const oldStyle = document.querySelector('link[data-nextlife-opening]');
    if (oldStyle?.sheet) { mount(audio,trigger);return; }
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.dataset.nextlifeOpening = 'true';
    style.href = asset+'nextlife-opening.css?v=7';
    const fail = setTimeout(() => { style.remove();audio?.pause();opening=false; },2500);
    style.addEventListener('load',() => { clearTimeout(fail);mount(audio,trigger); },{once:true});
    document.head.append(style);
  }

  function mount(audio,trigger) {
    const root = document.querySelector('nd-root');
    if (!root || location.pathname !== '/' || reduced.matches) {
      audio?.pause();opening=false;return;
    }
    const overlay = document.createElement('div');
    overlay.className = 'nl-opening';
    overlay.hidden = true;
    overlay.lang = locale();
    overlay.dir = overlay.lang === 'ar' ? 'rtl' : 'ltr';
    overlay.tabIndex = -1;
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-label','NextLife');
    const img = document.createElement('img');
    img.alt = '';
    img.width = 960; img.height = 540;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'nl-opening-close';
    close.textContent = copy[overlay.lang][1];
    overlay.append(img,close);
    document.body.append(overlay);
    let done = false, timer, ownInert = false;
    const previous = root.inert;
    const fail = setTimeout(() => finish(true),2200);
    const stopAudio = () => audio?.pause();
    window.addEventListener('pagehide',stopAudio,{once:true});
    function escape(evt) { if (evt.key === 'Escape') finish(false); }
    function finish(immediate) {
      if (done) return;
      done = true;
      clearTimeout(fail);clearTimeout(timer);
      stopAudio();
      window.removeEventListener('pagehide',stopAudio);
      document.removeEventListener('keydown',escape);
      if (preview && new URL(location.href).searchParams.get('intro') === '1') {
        url.searchParams.delete('intro');
        history.replaceState(history.state,'',url.pathname+url.search+url.hash);
      }
      const returnFocus = overlay.contains(document.activeElement);
      if (ownInert) root.inert = previous;
      if (returnFocus) (trigger || root.querySelector('.nl-opening-play'))?.focus({preventScroll:true});
      if (immediate || overlay.hidden) { overlay.remove();opening=false;return; }
      overlay.classList.add('is-leaving');
      overlay.setAttribute('aria-hidden','true');
      overlay.inert = true;
      setTimeout(() => { overlay.remove();opening=false; },280);
    }
    close.addEventListener('click',() => finish(false));
    img.addEventListener('error',() => finish(true),{once:true});
    img.addEventListener('load',() => {
      if (done || location.pathname !== '/' || location.hash) { finish(true);return; }
      clearTimeout(fail);
      overlay.hidden = false;
      root.inert = true;ownInert = true;
      overlay.focus({preventScroll:true});
      document.addEventListener('keydown',escape);
      if (audio) { try { audio.currentTime=0; } catch {} }
      timer = setTimeout(() => finish(false),35000);
    },{once:true});
    // A unique image resource gets its own SVG animation timeline for every replay.
    img.src = asset+'nextlife-opening.svg?v=9&play='+Date.now()+'-'+(++playback);
  }

  installPlayButton();
  if (preview && !reduced.matches) launch(false);
})();

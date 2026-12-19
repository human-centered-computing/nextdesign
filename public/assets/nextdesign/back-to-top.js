/* Shared NextLife workspace control. It never changes application data or routes. */
(() => {
  const source = document.currentScript?.src;
  if (!source || document.querySelector('[data-nd-back-to-top-style]')) return;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('back-to-top.css?v=1', source).href;
  style.dataset.ndBackToTopStyle = '';
  document.head.append(style);

  const words = { tr:'Yukarı çık', en:'Back to top', de:'Nach oben', ar:'العودة إلى الأعلى',
    ku:'Vegere jor', es:'Volver arriba', fr:'Retour en haut', ru:'Наверх', ja:'ページ上部へ', zh:'返回顶部' };
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'nd-back-to-top';
  button.hidden = true;
  const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
  icon.setAttribute('viewBox','0 0 24 24');
  icon.setAttribute('aria-hidden','true');
  const arrow = document.createElementNS(icon.namespaceURI,'path');
  arrow.setAttribute('d','M12 19V5m-6 6 6-6 6 6');
  icon.append(arrow);
  button.append(icon);
  document.body.append(button);

  const findSurface = () => document.querySelector('#nd-main-content, .nd-native-shell .nd-main, .nl-shell .nl-content')
    || (document.querySelector('#nd-code-sidebar') ? document.querySelector('main, [role="main"], .page-content') : null);
  let surface;
  let scheduled = false;
  function scrollers() {
    const entries = [];
    for (let node = surface; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
      if (node.scrollHeight > node.clientHeight && /auto|scroll|overlay/.test(getComputedStyle(node).overflowY)) entries.push(node);
    }
    if (document.scrollingElement) entries.push(document.scrollingElement);
    return entries;
  }
  function sync() {
    scheduled = false;
    if (!surface?.isConnected) surface = findSurface();
    const shown = !!surface && scrollers().some(node => node.scrollTop > 180);
    button.hidden = !shown;
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(sync);
    }
  }
  function localize() {
    const label = words[document.documentElement.lang.toLowerCase().split('-')[0]] || words.en;
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  button.addEventListener('click', () => {
    if (!surface?.isConnected) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    const heading = surface.querySelector('.nd-work-area-module, h1, [role="heading"]') || surface;
    if (!heading.hasAttribute('tabindex')) {
      heading.setAttribute('tabindex', '-1');
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
    }
    heading.focus({ preventScroll: true });
    for (const node of scrollers()) {
      if (node.scrollTop <= 0) continue;
      if (node === document.scrollingElement) window.scrollTo({ top: 0, behavior });
      else node.scrollTo({ top: 0, behavior });
    }
  });
  window.addEventListener('scroll', schedule, { passive: true });
  document.addEventListener('scroll', schedule, { passive: true, capture: true });
  window.addEventListener('resize', schedule, { passive: true });
  new MutationObserver(() => { if (!surface?.isConnected) schedule(); })
    .observe(document.body, { childList: true, subtree: true });
  new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  localize();
  schedule();
})();

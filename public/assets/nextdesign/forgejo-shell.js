/* NextCode-Core v17 custom/header adapter; native Git views and actions stay mounted. */
(() => {
  const navbar=document.querySelector('#navbar');
  if(!navbar||document.querySelector('#nd-code-sidebar'))return;
  const tr=document.documentElement.lang.startsWith('tr');
  const sidebar=document.createElement('aside');sidebar.id='nd-code-sidebar';sidebar.setAttribute('aria-label','NextLife');
  const brand=document.createElement('a');brand.href='/home';brand.className='nd-code-brand';brand.textContent='NextLife';
  const title=document.createElement('strong');title.textContent='NextCode';
  const filter=document.createElement('input');filter.type='search';filter.placeholder=tr?'Modülleri filtrele':'Filter modules';filter.setAttribute('aria-label',filter.placeholder);
  const nav=document.createElement('nav');
  const modules=[['NextLife','home'],['NextCode','nextcode/'],['NextDeveloper','nextdeveloper/'],['NextContribution','nextcontribution/'],['NextOrg','nextorg'],['NextRole','nextrole'],['NextID','nextid'],['NextAI','nextai'],['NextLog','nextlog'],['NextVoice','nextvoice'],['NextVoiceCenter','nextvoicecenter'],['NextVoiceResponse','nextvoiceresponse'],['NextProject','nextproject'],['NextResult','nextresult'],['NextHuman','nexthuman'],['NextSupport','nextsupport'],['NextLedger','nextledger/']];
  for(const [name,path] of modules){const link=document.createElement('a');link.href='/'+path;link.textContent=name;if(name==='NextCode')link.setAttribute('aria-current','page');nav.append(link);}
  filter.addEventListener('input',()=>{for(const link of nav.children)link.hidden=!link.textContent.toLocaleLowerCase().includes(filter.value.toLocaleLowerCase());});
  const toggle=document.createElement('button');toggle.type='button';toggle.id='nd-code-toggle';toggle.textContent='☰';toggle.setAttribute('aria-label',tr?'Modül menüsünü aç/kapat':'Toggle module menu');toggle.setAttribute('aria-controls',sidebar.id);toggle.setAttribute('aria-expanded','false');
  const backdrop=document.createElement('button');backdrop.type='button';backdrop.className='nd-code-backdrop';backdrop.setAttribute('aria-label',tr?'Menüyü kapat':'Close menu');backdrop.hidden=true;
  const close=()=>{document.body.classList.remove('nd-code-menu-open');toggle.setAttribute('aria-expanded','false');backdrop.hidden=true;};
  toggle.addEventListener('click',()=>{const open=document.body.classList.toggle('nd-code-menu-open');toggle.setAttribute('aria-expanded',String(open));backdrop.hidden=!open;});
  backdrop.addEventListener('click',close);document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
  const contribution=document.createElement('a');contribution.className='item nd-code-contributions';contribution.href='/module-contributions/nextcode';contribution.textContent=tr?'Katkı':'Contribute';contribution.title=tr?'Katkı için tıklayınız':'Click to contribute';navbar.prepend(contribution);
  const footer=document.createElement('footer');footer.className='nd-code-sidebar-footer';
  const activeBrand=document.createElement('a');activeBrand.href='/nextcode/';activeBrand.className='nd-code-active-brand';
  const section=document.createElement('small');section.textContent=tr?'Geliştirici':'Developer';activeBrand.append(title,section);
  const community=document.createElement('a');community.href='https://github.com/human-centered-computing';community.target='_blank';community.rel='noopener noreferrer';community.textContent=tr?'İnsan Merkezli Bilişim':'Human-Centered Computing';
  footer.append(activeBrand,community);
  sidebar.append(brand,filter,nav,footer);document.body.prepend(sidebar,backdrop);navbar.prepend(toggle);document.body.classList.add('nd-forgejo-shell');
})();

/* Shared workspace chrome control. */
(() => {
  const src = document.currentScript?.src;
  if (!src || document.querySelector('script[data-nd-back-to-top-script]')) return;
  const tag = document.createElement('script');
  tag.src = new URL('back-to-top.js?v=1', src).href;
  tag.dataset.ndBackToTopScript = '';
  document.head.append(tag);
})();

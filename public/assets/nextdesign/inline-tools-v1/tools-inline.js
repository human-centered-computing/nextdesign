(() => {
  'use strict';
  if (location.hostname !== 'nextlife.localhost' || window.nextLifeToolsInline) return;
  window.nextLifeToolsInline = true;
  const items=[
    ['data','Veri al','NextData','Yetkili, kişisel olmayan kaynakları önizle.'],
    ['analysis','Analiz et','NextData','Bu adıma eklenen seriyi özetle.'],
    ['evidence','Kanıt ekle','NextEvidence','Kaynak ve revizyonu açık adıma bağla.'],
    ['approval','İnsan onayı iste','NextApproval','Karar yetkisi tek kişideyse aynı sürüm için inceleme iste.'],
    ['vote','Oylamaya aç','NextVote','Topluluk onayı, seçim veya anket.'],
    ['help','Yardım iste','NextSupport','Uygulama sorununu proje açmadan ayır.'],
  ];
  const cases=[['ÖR-101','NextVoice · İhtiyaç bildirimi'],['ÖR-102','NextSupport · Uygulama desteği'],['ÖR-103','NextProject · Proje önerisi']];
  const stages=[['draft','Taslak'],['review','İnceleme'],['result','Sonuç']];
  const data=[{id:'ND-WATER-01',title:'NextWater · Depo seviyesi',rev:'r2',unit:'%',series:[58,62,66]},{id:'ND-ENERGY-02',title:'NextEnergy · Günlük üretim',rev:'r1',unit:'kWh',series:[21,24,27]}];
  const m=(tag,text='',opts={})=>Object.assign(document.createElement(tag),{textContent:text},opts);
  const action=(label,fn)=>{const b=m('button',label,{type:'button'});b.addEventListener('click',fn);return b;};
  function select(label,options,value,choose){
    const el=m('select');el.setAttribute('aria-label',label);
    for(const [key,name] of options)el.append(new Option(name,key));
    el.value=value;el.addEventListener('change',()=>choose(el.value));return el;
  }
  const empty=()=>({rev:1,source:data[0].id,attached:null,proof:false,procedure:'single',mode:'approval',scenario:'quorum'});
  const view=new Map(); const history=[]; let order=items.map(x=>x[0]),edit=false,open=new Set(),caseId=cases[0][0],stage='draft',visibleDemo=true, notice='';
  const key=()=>caseId+'/'+stage;
  const get=()=>{if(!view.has(key()))view.set(key(),empty());return view.get(key());};
  function change(fn){history.push({order:[...order],key:key(),state:{...get()}});if(history.length>50)history.shift();fn();notice='';render();}
  const undo=()=>{const prior=history.pop();if(!prior)return;order=prior.order;view.set(prior.key,prior.state);[caseId,stage]=prior.key.split('/');notice='Son deneme değişikliği geri alındı.';render();};
  let panel,anchor,root,restoreButton;
  function targetHome(){return ['/home','/nextdesign'].includes(location.pathname.replace(/\/$/,''));}
  function restore(){
    if(panel?.hasAttribute('data-inline-trial')){
      if(anchor?.parentNode)anchor.after(panel);
      panel.removeAttribute('data-inline-trial');
    }
    root?.remove();
  }
  function currentSource(){return data.find(x=>x.id===get().source);}
  const result=(parent,text='')=>{const o=m('output',text,{className:'nlt-result'});o.hidden=!text;parent.append(o);return msg=>{o.textContent=msg;o.hidden=!msg;};};
  const fmt=n=>new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format(n);
  function render(){
    if(!root?.isConnected)return;
    const focused=root.contains(document.activeElement)?document.activeElement?.getAttribute('data-restorable'):null;
    root.replaceChildren();const v=get();
    const head=m('div','',{className:'nlt-head'}),tools=m('div','',{className:'nlt-operations'});
    const e=action(edit?'Düzenlemeyi bitir':'Düzenle',()=>{edit=!edit;render()});e.setAttribute('data-restorable','edit');
    const u=action('Geri al',undo);u.disabled=!history.length;u.setAttribute('data-restorable','undo');
    tools.append(e,u,action('Eski görünüme dön',()=>{visibleDemo=false;restore();enableRestoreButton()}));
    head.append(m('h3','Örnek iş akışları'),tools);root.append(head);
    root.append(m('p','Yalnızca örnek veri. Gerçek kayıt, istek, oy veya onay gönderilmez.',{className:'nlt-example'}));
    const context=m('div','',{className:'nlt-context'});context.append(
      select('Örnek vaka',cases,caseId,id=>{caseId=id;notice='';render()}),
      select('Aşama',stages,stage,id=>{stage=id;notice='';render()}),
      select('Yetki kuralı (örnek)',[['single','Tek yetkili kişi'],['group','Yetkili topluluk']],v.procedure,id=>change(()=>v.procedure=id)),
      m('span',caseId+' · r'+v.rev),
      action('Yeni örnek sürüm',()=>change(()=>{v.rev++;v.attached=null;v.proof=false;}))
    );root.append(context);
    if(notice){const n=m('p',notice);n.setAttribute('role','status');root.append(n);}
    const stepGrid=m('div','',{className:'nlt-step-grid'});root.append(stepGrid);
    for(const [i,id] of order.entries()){
      const [,label,module,desc]=items.find(x=>x[0]===id);
      const d=m('details','',{open:open.has(id)});d.dataset.tool=id;
      const h=m('summary');h.append(m('strong',label),m('small',module));
      d.append(h);d.addEventListener('toggle',()=>d.open?open.add(id):open.delete(id));
      if(edit){const t=m('div','',{className:'nlt-order'});
        for(const [delta,word] of [[-1,'Yukarı'],[1,'Aşağı']]){
          const b=action(word,()=>change(()=>{[order[i],order[i+delta]]=[order[i+delta],order[i]]}));b.disabled=!order[i+delta];b.setAttribute('aria-label',label+' '+word.toLowerCase());b.setAttribute('data-restorable',id+delta);t.append(b);
        }d.append(t);}
      const body=m('div','',{className:'nlt-body'});body.append(m('p',desc));d.append(body);
      if(id==='data'){
        body.append(select('NextData kaydı',data.map(x=>[x.id,x.title]),v.source,id=>change(()=>v.source=id)));
        const x=currentSource();body.append(m('p',x.id+' · '+x.rev+' · (Örnek veri). Kişisel veri listelenmez.'));
        body.append(action('Veriyi bu adıma ekle',()=>change(()=>{if(v.attached!==x.id)v.proof=false;v.attached=x.id;})));
        if(v.attached)result(body,'Bağlı kaynak: '+v.attached+' · '+caseId);
      }else if(id==='analysis'){
        const x=data.find(x=>x.id===v.attached);
        const out=result(body,x?'Seçili kaynak: '+x.id+' / '+x.rev:'Önce Veri al ile bu adıma bir kaynak ekle.');
        const run=action('Örnek ortalamayı hesapla',()=>out('Ortalama: '+fmt(x.series.reduce((a,b)=>a+b,0)/x.series.length)+' '+x.unit+' · '+x.id+' / '+x.rev));
        run.disabled=!x;body.prepend(run);
      }else if(id==='evidence'){
        const b=action('Ekli kaynağı kanıt olarak işaretle',()=>change(()=>v.proof=true));b.disabled=!v.attached||v.proof;
        body.append(b);if(v.proof)result(body,'Örnek kanıt · '+v.attached+' · '+caseId+' / r'+v.rev);
      }else if(id==='approval'){
        const out=result(body,v.procedure==='group'?'Bu adımın onayı yetkili topluluğa ait. NextVote kullanılmalı.':'');
        const run=action('Onay isteğini önizle',()=>out(caseId+' / r'+v.rev+' · Bekleyen bireysel inceleme taslağı · '+(v.proof?'Kanıt: '+v.attached:'Kanıt eklenmedi')+'. Gönderilmedi.'));
        run.disabled=v.procedure!=='single';body.prepend(run);
      }else if(id==='vote'){
        body.append(select('Oylama türü',[['approval','Topluluk onayı'],['election','Seçim'],['survey','Anket']],v.mode,id=>change(()=>v.mode=id)));
        if(v.mode==='approval')body.append(select('Örnek katılım',[['quorum','5/7 katılım · 4 kabul'],['short','3/7 katılım · 3 kabul'],['reject','5/7 katılım · 2 kabul']],v.scenario,id=>change(()=>v.scenario=id)));
        const out=result(body,v.mode==='approval'&&v.procedure!=='group'?'Bu adımı bir kişi onaylar. Topluluk onayı bu yetkinin yerine geçmez.':'');
        const run=action('Örnek sonucu hesapla',()=>{
          let text=v.mode==='survey'?'7 örnek görüş; bağlayıcı onay yok.':v.mode==='election'?'5 geçerli örnek oy: A 3, B 2. Örnek seçim kuralına göre A seçildi; adım onayı değil.':v.scenario==='short'?'Yetersayı: 3/7. Karar oluşmadı.':v.scenario==='reject'?'5/7 katılım, 2 kabul. Çoğunluk yok: onaylanmadı.':'5/7 katılım, 4 kabul. Yetkili grubun örnek onayı: '+caseId+' / r'+v.rev+'. İkinci kişi onayı gerekmez.';
          out(text+' Gerçek oy kullanılmadı.');
        });run.disabled=v.mode==='approval'&&v.procedure!=='group';body.insertBefore(run,body.querySelector('output'));
      }else if(id==='help'){
        const out=result(body);body.prepend(action('Destek taslağını göster',()=>out(caseId+' · '+stages.find(x=>x[0]===stage)[1]+' · Uygulama desteği. Proje açılmaz; istek gönderilmedi.')));
      }
      stepGrid.append(d);
    }
    if(focused)root.querySelector('[data-restorable="'+CSS.escape(focused)+'"]')?.focus();
  }
  function enableRestoreButton(){
    if(restoreButton?.isConnected||!panel?.isConnected)return;
    restoreButton=action('Yeni araçları göster',()=>{visibleDemo=true;restoreButton.remove();mount()});
    restoreButton.className='nd-btn nd-btn--ghost nd-tools-demo-restore';
    const header=panel.querySelector('.nd-dock-header');
    if(header)header.insertBefore(restoreButton,header.querySelector('.nd-dock-close'));
  }
  let queued=false;
  function mount(){
    queued=false;
    if(!targetHome()){restore();restoreButton?.remove();return;}
    const next=document.getElementById('workspace-tools-panel');
    const main=document.getElementById('nd-main-content');
    const top=document.getElementById('workspace-tools-top-toggle');
    if(!next||!main||!top)return;
    if(next!==panel){anchor?.remove();panel=next;anchor=document.createComment('original tools dock location');panel.before(anchor);root=null;}
    if(!visibleDemo){enableRestoreButton();return;}
    const native=panel.hasAttribute('data-tools-native');
    const header=main.querySelector(':scope > .nd-work-area-header');
    if(!native && (panel.parentElement!==main || (header && panel.nextElementSibling!==header) || (!header && main.firstElementChild!==panel))){
      if(header?.parentElement===main)header.before(panel);else main.prepend(panel);
    }
    if(!native && !panel.hasAttribute('data-inline-trial'))panel.setAttribute('data-inline-trial','');
    if(!root?.isConnected){root=m('section','',{id:'nextlife-inline-tools'});root.setAttribute('aria-label','Yerel işlem araçları denemesi');const slot=panel.querySelector('.nd-tools-demo-slot');const original=panel.querySelector('.nd-tools-list');if(slot)slot.append(root);else if(original)original.before(root);else panel.append(root);render();}
  }
  const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(mount)}};
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
  window.addEventListener('popstate',schedule);
  mount();
})();

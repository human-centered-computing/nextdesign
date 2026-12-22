(() => {
  'use strict';
  if (!['nextlife.localhost','localhost','127.0.0.1'].includes(location.hostname)) return;
  const root=document.getElementById('three-entry-trial');
  if (!root) return;
  const paths=[
    {id:'voice',module:'NextVoice',title:'Bir ihtiyaç veya öneri bildir',field:'Kendi sözlerinizle ne oldu?',fill:'Kuyruk kısaldı ama kayıt olamadım; nedenini bilmiyorum.',result:'Kurumsal bildirim önizlemesi',ref:'ÖR-VOICE-01',next:'Özgün ifade korunur. İnsan incelemesi ayrı bir seçenektir; destek kaydı veya proje açılmaz.'},
    {id:'support',module:'NextSupport',title:'Uygulama için yardım al',field:'Hangi işlemde sorun yaşadınız?',fill:'NextNotify 1.4.2 paketi · Chrome, macOS. Bildirimler → Okunmamış filtresine geçip bir bildirimi okuduktan sonra sayfayı yeniliyorum. Liste boş ama rozet hâlâ 1 gösteriyor. Her denemede tekrarlanıyor. Beklenen: okunan bildirim listeden çıkınca rozet de güncellenmeli.',result:'Uygulama destek kaydı önizlemesi',ref:'ÖR-SUPPORT-01',next:'Teknik yardım rotası: uygulama desteği. Bu deneme kurumsal karar veya proje oluşturmaz.'},
    {id:'project',module:'NextProject',title:'Bir proje önerisi hazırla',field:'Kapsamı ve yapılacak işi yazın',fill:'Proje: Kampüs bakım taleplerini görünür kılma.\nSorun: Arızalar farklı kanallara gidiyor; bildiren kişi kimin ilgilendiğini öğrenemiyor.\nKapsam: İki binada altı haftalık pilot. Tek form, yetkili teknik ekibe yönlendirme, durum takibi ve kapanış teyidi. Satın alma ve acil müdahale kapsam dışı.\nPlan: İlk iki hafta mevcut süreleri ölç, üçüncü hafta form ve iş akışını dene, son üç hafta pilotu izle ve mevcut yöntemle karşılaştır.\nSorumlu: Teknik işler ve iki bina sorumlusu.',impact:'İlk yanıtın ortanca süresini başlangıca göre %30 azaltmak; pilotta taleplerin en az %90’ında durumun bildiren kişi tarafından görülebildiğini doğrulamak.',result:'Proje önerisi önizlemesi',ref:'ÖR-PROJECT-01',next:'İnsan incelemesi gerekir. Görev atama, uygulama yetkisi veya kod deposu açılmaz.'}
  ];
  const outcomeChecks={
    voice:'Kuyruk kısaldıktan sonra kim hâlâ kayıt olamadı? Kuyruğun kısalması, erişimin iyileştiğini tek başına göstermez.',
    support:'Düzeltmeden sonra aynı adımları tekrarlayın: Sayfayı yenileyince rozet okunmamış listeyle eşleşiyor mu?',
    project:'Pilottan önce başlangıç değerlerini belirleyin; sonra yanıt süresini ve talep sahibinin durumu görebildiğini ayrı ayrı ölçün.'
  };
  const dataCatalogue=[
    {id:'ND-WATER-01',name:'NextWater · Depo seviyesi',revision:'r2',date:'17.12.2026',value:'%62',unit:'%',series:[58,62,66],allowed:true},
    {id:'ND-ENERGY-02',name:'NextEnergy · Günlük üretim',revision:'r1',date:'17.12.2026',value:'24 kWh',unit:'kWh',series:[21,24,27],allowed:true},
    {id:'ND-VOICE-04',name:'NextVoice · Temaya göre bildirim sayısı',revision:'r1',date:'17.12.2026',value:'Kayıt erişimi: 18 bildirim',unit:'bildirim/gün',series:[5,6,7],allowed:true,note:'Yalnızca toplu sayı; öğrenci ifadeleri ve kimlikleri yok.'},
    {id:'ND-SUPPORT-05',name:'NextSupport · Paket hata sayısı',revision:'r2',date:'17.12.2026',value:'Bildirim rozeti: 12 hata bildirimi',unit:'bildirim/gün',series:[3,4,5],allowed:true,note:'Yalnızca hata kategorisi ve toplam; destek kayıtlarının içeriği yok.'},
    {id:'ND-CALL-06',name:'NextCall · 15 dakikalık yoğunluk örneği',revision:'r1',date:'17.12.2026',value:'Üç aralıkta 30 çağrı',unit:'çağrı/15 dk',series:[8,10,12],allowed:true,note:'15 dakikalık toplu örnekler; ses, döküm veya telefon numarası yok.'},
    {id:'ND-VOTE-07',name:'NextVote · Toplu katılım özeti',revision:'r1',date:'17.12.2026',value:'Üç turda 72 oy',unit:'oy/tur',series:[21,24,27],allowed:true,note:'Yalnızca toplu katılım; kişisel oy tercihi yok. Bu sayı onay kararı değildir.'},
    {id:'ND-WATER-03',name:'NextWater · Kısıtlı ölçüm',allowed:false},
    {id:'ND-PERSONAL-DEMO',classification:'personal',allowed:false}
  ];
  const state=new Map(paths.map(p=>[p.id,{text:'',impact:'',result:null,dataRefs:[]}]));
  let toolsOpen=false;
  const buttons=document.getElementById('trial-choices'),pane=document.getElementById('trial-pane');
  const make=(tag,txt,props={})=>Object.assign(document.createElement(tag),{textContent:txt},props);
  const label=(txt,id)=>make('label',txt,{htmlFor:id});
  const example=()=>make('span','(Örnek veri)',{className:'example'});
  let active=paths[0];
  function paint(p) {
    active=p;
    [...buttons.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.flow===p.id)));
    const d=state.get(p.id), form=make('form','',{className:'trial-form'}); form.id='trial-form';
    const original=make('textarea','',{id:'trial-text',required:true,maxLength:600,value:d.text,placeholder:'Yalnızca kurgusal örnek'});
    form.append(label(p.field,original.id),original);
    let impact;
    if(p.impact){impact=make('input','',{id:'trial-impact',required:true,maxLength:250,value:d.impact,placeholder:'Ölçülmesi beklenen yarar'});form.append(label('Beklenen insan faydası',impact.id),impact);}
    const actions=make('div','',{className:'trial-actions'});
    const fill=make('button','Örnek doldur',{type:'button',className:'secondary',id:'trial-fill'});
    const run=make('button','Örnek sonucu göster',{type:'submit',className:'primary'});
    const link=make('a',p.module+' tasarımını incele',{href:'#'+p.module,className:'trial-link'});
    actions.append(fill,run);form.append(actions,link);
    const output=make('section','',{className:'trial-output',id:'trial-output'}); output.setAttribute('aria-live','polite');
    function show(){
      output.replaceChildren();
      if(!d.result){output.hidden=true;return;}
      const title=make('strong',p.result+' · '+p.ref+' ');
      title.append(example());
      output.append(title,make('blockquote',d.result.text));
      if(p.impact)output.append(make('p','Beklenen fayda: '+d.result.impact));
      output.append(make('p',p.next),make('p','Sonucu değerlendir: '+outcomeChecks[p.id]));output.hidden=false;
    }
    const save=()=>{d.text=original.value;d.impact=impact?.value||'';d.result=null;show();};
    original.addEventListener('input',save);impact?.addEventListener('input',save);
    fill.addEventListener('click',()=>{original.value=p.fill;if(impact)impact.value=p.impact.replace(/^Örn\. /,'');save();original.focus();});
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!original.value.trim()){original.value='';original.reportValidity();return;}
      if(impact&&!impact.value.trim()){impact.value='';impact.reportValidity();return;}
      d.result={text:original.value,impact:impact?.value||''};show();
    });
    const tools=make('details','',{className:'trial-data',id:'trial-data-tools',open:toolsOpen});
    tools.addEventListener('toggle',()=>{toolsOpen=tools.open;});
    const summary=make('summary','Araçlar → Veri al · NextData');
    const help=make('p','Kaynak modüllerin örnek kayıtları NextData üzerinden gösterilir. Önizlemek veya analiz etmek, kaydı akışa eklemez. ');
    const privacy=make('p','',{className:'trial-privacy-note'});
    privacy.append(make('strong','Not: Kişisel veriler alınamaz. Kişisel verilere erişim özel izne tabidir.'));
    help.append(example());
    const select=make('select','',{id:'trial-data-select'});
    select.append(new Option('Veri kaynağı seçin',''));
    const visibleCatalogue=dataCatalogue.filter(row=>row.classification!=='personal');
    for(const row of visibleCatalogue)select.append(new Option(row.name,row.id));
    select.size=select.options.length;
    const preview=make('div','',{id:'trial-data-preview',className:'trial-data-preview'});
    preview.setAttribute('aria-live','polite');
    const refs=make('ul','',{id:'trial-data-refs',className:'trial-data-refs'});
    const renderRefs=()=>refs.replaceChildren(...d.dataRefs.map(ref=>{
      const li=make('li',ref.name+' · '+ref.id+' / '+ref.revision+' · '+ref.stage+' ');
      const remove=make('button','Çıkar',{type:'button',className:'secondary'});
      remove.addEventListener('click',()=>{d.dataRefs=d.dataRefs.filter(x=>x!==ref);renderRefs();renderData();select.focus();});
      li.append(remove);return li;
    }));
    const renderData=()=>{
      const item=visibleCatalogue.find(x=>x.id===select.value);
      preview.replaceChildren();
      if(!item)return;
      if(!item.allowed){preview.append(make('p','Bu kurgusal kayıt için okuma izni yok. İçerik gösterilmez.'));return;}
      const value=make('p',item.value+' · '+item.id+' · '+item.revision+' · '+item.date+' ');value.append(example());
      preview.append(value);
      if(item.note)preview.append(make('p',item.note));
      const add=make('button','Bu adıma ekle',{type:'button',className:'secondary',id:'trial-data-add',disabled:d.dataRefs.some(x=>x.id===item.id&&x.stage===(d.result?'Sonuç önizlemesi':'Taslak'))});
      add.addEventListener('click',()=>{
        const stage=d.result?'Sonuç önizlemesi':'Taslak';
        if(!d.dataRefs.some(x=>x.id===item.id&&x.stage===stage))d.dataRefs.push({id:item.id,name:item.name,revision:item.revision,stage});
        renderRefs();renderData();select.focus();
      });
      const analysis=make('p','',{id:'trial-data-analysis'});analysis.hidden=true;analysis.setAttribute('aria-live','polite');
      const analyze=make('button','Analiz et',{type:'button',className:'secondary',id:'trial-data-analyze'});
      analyze.addEventListener('click',()=>{
        const fmt=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2});
        const cells=item.series;
        analysis.replaceChildren(document.createTextNode('Ölçüm: '+cells.length+' · Ortalama: '+fmt.format(cells.reduce((a,b)=>a+b,0)/cells.length)+' '+item.unit+' · En düşük/en yüksek: '+fmt.format(Math.min(...cells))+' / '+fmt.format(Math.max(...cells))+' '+item.unit+' · '+item.id+' / '+item.revision+' '),example());
        analysis.hidden=false;
      });
      const buttons=make('div','',{className:'trial-actions'});buttons.append(add,analyze);
      preview.append(buttons,analysis);
    };
    select.addEventListener('change',renderData);
    form.addEventListener('submit',renderData);
    original.addEventListener('input',renderData);impact?.addEventListener('input',renderData);fill.addEventListener('click',renderData);
    tools.append(summary,help,privacy,label('Veri kaynakları (NextData üzerinden)',select.id),select,preview,refs);
    pane.replaceChildren(form,output,tools);show();renderRefs();
  }
  for (const p of paths) {
    const button=make('button','',{type:'button',className:'trial-choice'});
    button.dataset.flow=p.id;button.append(make('strong',p.module),make('span',p.title));button.addEventListener('click',()=>{if(p!==active)paint(p);});buttons.append(button);
  }
  root.hidden=false;paint(active);
})();

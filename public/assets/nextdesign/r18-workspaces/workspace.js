(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const lang = 'tr';
  const groups = {
    workspace:'Çalışma alanı ve tasarım',
    'identity-and-control':'Kimlik ve yetki',
    'data-and-knowledge':'Veri ve bilgi',
    'human-entry-and-participation':'İnsan, destek ve katılım',
    'transformation-and-delivery':'Çözüm ve uygulama',
    'ai-and-governance':'Yapay zekâ ve yönetişim',
    'evidence-impact-and-publication':'Kanıt, etki ve yayın',
    'domain-applications':'Alan uygulamaları'
  };
  const route = [
    ['NextVoice','İnsanı dinle'],['NextSupport','Uygulama desteği'],['NextDeveloper','Çözüm seçenekleri'],
    ['NextRoadmap','Analiz kaydı'],['NextApproval','İnsan kararı'],['NextProject','Yetkili uygulama'],
    ['NextCode','Gerekirse kod'],['NextResult','İnsandaki sonuç']
  ];
  const cases = {
    kayit: { name:'Kayıt sırası', id:'ÖR-0142', version:'r2', owner:'Bildirimi yapan kişi', decision:'Yetkili birim sorumlusu', access:'Paylaşım yetkisi yok', appeal:'İnsan desteği ve itiraz', report:'Sıra kısaldı ama kayda erişemeyenlerin durumu bilinmiyor.' },
    erisim: { name:'Erişim düzeltilmesi', id:'ÖR-0148', version:'r3', owner:'Erişim talebi sahibi', decision:'Yetkili inceleme sorumlusu', access:'Yalnızca inceleme taslağı', appeal:'Bağımsız insan incelemesi', report:'Erişim sorunu bildirildi; düzeltme henüz doğrulanmadı.' }
  };
  const el=(tag,cls,content)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(content!==undefined)n.textContent=content;
    return n;
  };
  const synthetic=(v)=>{
    const e=el('span',null,v);
    e.append(' ',el('strong','example','(Örnek veri)'));
    return e;
  };
  const idPart=(s)=>encodeURIComponent(s);
  const key='nextdesign.r18-preview.v1';
  const storage={
    get(){try{return JSON.parse(sessionStorage.getItem(key))||{}}catch{return {}}},
    set(x){try {sessionStorage.setItem(key,JSON.stringify(x));} catch {}}
  };
  const saved=storage.get();
  let variant=saved.variant==='detailed'?'detailed':'simple';
  let activeCase=Object.hasOwn(cases,saved.case)?saved.case:'kayit';
  let source, analysis, list, byId, selected, links;
  const card=(heading,detail)=>{const a=el('section','card');a.append(el('h3',null,heading));if(detail)a.append(el('p',null,detail));return a;};
  const button=(caption,classes,callback)=>{
    const x=el('button',classes,caption);x.type='button';x.addEventListener('click',callback);return x;
  };
  const persist=()=>storage.set({variant,case:activeCase});
  const selectedId=()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return ''}};
  const go=(id)=>{if(id!==selected)location.hash=idPart(id)};
  const showDialog=(title,msg,rows=[])=>{
    const b=$('preview-body');
    b.replaceChildren(el('h2',null,title),el('p','muted',msg));
    for(const row of rows){const a=el('div','field');a.append(el('strong',null,row.label),synthetic(row.value));b.append(a);}
    const d=$('preview');if(!d.open)d.showModal();
  };
  const safeLink=(url,label)=>{
    const a=el('a',null,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  };
  function searchKey(s){return s.toLocaleLowerCase(lang).normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('ı','i').replaceAll(/[^a-z0-9]/g,'');}
  function renderList(){
    const fam=$('family').value;
    const existing=$('module-list'), selectedButton=existing.querySelector('[aria-current="page"]');
    let oldTop=existing.scrollTop;
    const terms=$('search').value.trim().split(/\s+/).map(searchKey).filter(Boolean);
    const filtered=list.filter(m=>(!fam||m.family===fam)&&terms.every(term=>
      searchKey([m.name,m.design.title,analysisRoles[m.name],analysisSummaries[m.name]].join(' ')).includes(term)));
    $('match').textContent=filtered.length+' / '+list.length+' tasarım görünümü';
    existing.replaceChildren();
    if(!filtered.length)existing.append(el('p','muted','Bu filtreyle eşleşen modül yok.'));
    for(const m of filtered){
      const b=button('', 'module-button',()=>go(m.name));
      if(m.name===selected)b.setAttribute('aria-current','page');
      b.dataset.module=m.name;
      b.append(el('span','order',String(m.order).padStart(2,'0')),el('span',null,m.name));
      existing.append(b);
    }
    existing.scrollTop=oldTop;
    if(selectedButton&&document.activeElement===selectedButton)existing.querySelector('[aria-current="page"]')?.focus({preventScroll:true});
  }
  function updateRoute(){
    const root=$('route');root.replaceChildren();
    for(const [name,title] of route){
      const li=el('li'), a=el('a',null,title);
      a.href='#'+idPart(name);
      if(name===selected)a.setAttribute('aria-current','page');
      a.append(el('span',null,name));li.append(a);root.append(li);
    }
  }
  function caseMeta(){
    const c=cases[activeCase], box=el('div','casebox');
    const label=el('label',null,'Ortak senaryo ');label.htmlFor='case-select';label.append(el('strong','example','(Örnek veri)'));
    const sel=el('select','case-select');sel.id='case-select';
    Object.entries(cases).forEach(([k,v])=>{const option=el('option',null,v.name);option.value=k;sel.append(option)});
    sel.value=activeCase;
    sel.addEventListener('change',()=>{activeCase=sel.value;persist();renderStage();$('case-select')?.focus()});
    const id=el('p');id.append(synthetic(c.id+' · '+c.version));
    box.append(label,sel,id);return box;
  }
  function samples(d){
    const layout=d.layout;
    if(layout==='table'){
      const table=el('table','sample-table'),thead=el('thead'),tr=el('tr'),tbody=el('tbody');
      for(const v of ['Alan','Önizleme değeri']){const h=el('th',null,v);h.scope='col';tr.append(h)}
      thead.append(tr);table.append(thead,tbody);
      for(const row of d.sample){const r=el('tr'),h=el('th',null,row.label),value=el('td');h.scope='row';value.append(synthetic(row.value));r.append(h,value);tbody.append(r)}
      return table;
    }
    const root=el('div',layout);root.dataset.layout=layout;
    for(const row of d.sample){const f=el('div','field');f.append(el('strong',null,row.label),synthetic(row.value));root.append(f)}
    return root;
  }
  function integrationCard(module, scenario) {
    const panel=card('Modüller birlikte nasıl çalışır?', 'Bu deneme bağlantı, yetki ve revizyon kurallarını örnek verilerle gösterir. Gerçek servis testi değildir.');
    const relevant=links.filter(edge=>edge.from===module.name || edge.to===module.name);
    if(!relevant.length){panel.append(el('p','muted','Bu görünüm için katalogda doğrulanabilir bir bağlantı tanımı bulunmuyor.'));return panel;}
    const select=el('select');select.id='connection-select';select.setAttribute('aria-label','Modül bağlantısı');
    relevant.forEach((edge,i)=>select.append(new Option(edge.from+' → '+edge.to,String(i))));
    const kind=el('select');kind.id='connection-scenario';kind.setAttribute('aria-label','Örnek bağlantı koşulu');
    for(const [k,t] of [['ok','Yetkili ve güncel'],['denied','Yetkisiz'],['scope','Başka kurum'],['stale','Eski revizyon'],['private','Kişisel veri, özel izin yok'],['pending','Alıcı henüz kabul etmedi']])kind.append(new Option(t,k));
    const rule=el('p','muted',relevant[0].rule);
    const output=el('output','connection-result');output.setAttribute('aria-live','polite');output.setAttribute('aria-atomic','true');
    const evaluate=()=>{
      const edge=relevant[Number(select.value)], situation=kind.value;
      const result=window.NextDesignIntegration.preview(edge,{caseId:scenario.id,currentRevision:scenario.version,
        requestedRevision:situation==='stale'?'r0':scenario.version,fromInstitution:'örnek-a',toInstitution:situation==='scope'?'örnek-b':'örnek-a',
        permitted:situation!=='denied',personal:situation==='private',specialPermission:false,receiverAccepted:situation!=='pending',
        protected:true,shieldAvailable:true,decisionType:'binding-group'});
      const messages={preview:'Devir önizlendi; gerçek kayıt gönderilmedi. '+(result.reference??''),denied:'Erişim reddedildi; hiçbir veri aktarılmadı.',stale:'Bu sürüm artık güncel değil; eski onay kullanılmadı.',private:'Özel izin yok; kişisel veri paylaşılmadı.',pending:'Alıcı kabul etmedi; gönderenin kaydı açık kalır.'};
      output.replaceChildren(synthetic(messages[result.state]??'Bağlantı önizlenemedi.'));
    };
    const clear=()=>{rule.textContent=relevant[Number(select.value)].rule;output.replaceChildren();};
    select.addEventListener('change',clear);kind.addEventListener('change',clear);
    const intro=el('div','connection-controls');intro.append(select,kind,button('Bağlantıyı dene','secondary',evaluate));
    panel.classList.add('wide');panel.append(intro,rule,output);return panel;
  }
  function renderStage(){
    const m=byId.get(selected), d=m.design, c=cases[activeCase], stage=$('stage');
    $('crumb').textContent=m.name;
    $('simple').setAttribute('aria-pressed',String(variant==='simple'));
    $('detailed').setAttribute('aria-pressed',String(variant==='detailed'));
    stage.dataset.view=variant;
    const hero=el('section','hero'), description=el('div');
    const viewSummary=variant==='detailed'?'Ayrıntılı görünüm · İşlevler, modül devri ve kabul ölçütleri':'Sade görünüm · Vaka özeti ve temel işlem';
    const boundary=el('p','module-boundary');boundary.append(el('strong',null,'Kapsam ve sınır: '),document.createTextNode(m.boundary));
    description.append(el('div','view-summary',viewSummary),el('div','eyebrow',groups[m.family]||'Çalışma alanı'),el('h2',null,d.title),el('p','analysis-summary',analysisSummaries[m.name]),boundary);
    hero.append(description,caseMeta());
    const cards=el('div','cards');
    const sampleCard=card(m.name+' çalışma alanı','Aşağıdaki değerler modülün ne göstereceğini anlatan kurgusal örneklerdir.');
    sampleCard.append(samples(d),button(d.action,'primary',()=>showDialog('Önizleme · '+m.name,'Bu bir tasarım önizlemesidir. Buradan gönderim, etkinleştirme veya onay yapılamaz.',d.sample)));
    const state=card('İnsan ve yetki','Sade ve Ayrıntılı görünümler aynı vakayı, revizyonu ve karar sahibini gösterir.');
    for(const [l,v] of [['Kayıt sahibi',c.owner],['Karar sahibi',c.decision],['Yetki',c.access],['İtiraz yolu',c.appeal]]){
      const row=el('div','field');row.append(el('strong',null,l),synthetic(v));state.append(row);
    }
    const rights=el('div','rights');
    rights.append(button('İnsan desteği ve itiraz','secondary',()=>showDialog('İnsan desteği ve itiraz','Bu örnekte insan desteğine ulaşmak için proje açılmaz. Önizlemeden gerçek başvuru gönderilmez.',[{label:'Özgün bildirim',value:c.report},{label:'İtiraz yolu',value:c.appeal}])));state.append(rights);
    if(variant==='detailed'){
      const features=card('Bu modül ne yapar?'), ul=el('ul');
      for(const f of m.functions)ul.append(el('li',null,f));
      features.append(ul);
      const handoff=card('Devir ve modül sınırı',m.handoff);
      if(m.contacts)handoff.append(el('p',null,'Başlıca temas: '+m.contacts));
      const evidence=card('Kanıt ve revizyon','Yeni bir kanıt gelirse eski onay yeniden kullanılmaz. Taslak korunur. Teslim kaydı, insan üzerindeki etkiyi kanıtlamaz.');
      evidence.classList.add('wide','gate');
      evidence.append(safeLink(source.source,'17. tur modül kataloğu ↗'),document.createTextNode(' · '),safeLink(source.decisions,'Tasarım kararları ve sınırlar ↗'));
      const acceptance=card('Kabul testi',analysis.acceptance[m.name]);
      const details=el('section','cards detail-cards');
      details.setAttribute('aria-label','Modül ayrıntıları');
      details.append(features,handoff,acceptance,evidence);
      cards.append(sampleCard,state,integrationCard(m,c));
      stage.replaceChildren(hero,details,cards);
    }else{
      cards.append(sampleCard,state,integrationCard(m,c));
      stage.replaceChildren(hero,cards);
    }
  }
  let readingAnalysis=false;
  const analysisRoles=Object.freeze({
  "NextLife": "Çekirdek",
  "NextDesign": "Kişiselleştirilebilir tasarım",
  "NextID": "Çok hesap, tek giriş",
  "NextRole": "Rol ve yetki yönetimi",
  "NextOrg": "Kurum ve birim yönetimi",
  "NextPerson": "Kişisel profil ve tercihler",
  "NextConfig": "Ayar ve sürüm yönetimi",
  "NextLog": "İşlem kayıtları",
  "NextMonitor": "Servis sağlığı ve izleme",
  "NextStorage": "Dosya saklama ve erişim",
  "NextData": "Veri kaynakları ve kalite",
  "NextArchive": "Arşiv ve saklama süreleri",
  "NextIntegration": "Sistemleri birbirine bağlama",
  "NextCollect": "İzinli ve periyodik veri toplama",
  "NextSearch": "Yetkiye göre arama",
  "NextKnowledge": "Kaynaklı bilgi yönetimi",
  "NextDocs": "Belge hazırlama ve sürümleme",
  "NextForm": "Erişilebilir dijital formlar",
  "NextMessage": "İş bağlamında mesajlaşma",
  "NextNotify": "Bildirim ve teslim takibi",
  "NextView": "Data görselleştirme",
  "NextVoice": "İhtiyaç ve geri bildirim",
  "NextVoiceCenter": "Bildirimleri inceleme ve yönlendirme",
  "NextVoiceResponse": "Yanıt ve yeniden inceleme",
  "NextVote": "Toplu onay, seçim ve anket",
  "NextSupport": "Teknik yardım ve hata takibi",
  "NextDeveloper": "İhtiyaçtan çözüm tasarımına",
  "NextRoadmap": "Analiz ve yol haritası",
  "NextAgora": "Kanıta dayalı tartışma",
  "NextProject": "Proje kapsamı ve yürütme",
  "NextTask": "Görev ve teslim takibi",
  "NextCode": "Kod ve sürüm yönetimi",
  "NextResult": "İnsan üzerindeki etkiyi ölçme",
  "NextFlow": "İş akışı yönetimi",
  "NextApproval": "Yetkili insan onayı",
  "NextAudit": "Bağımsız denetim ve takip",
  "NextLedger": "Doğrulanabilir kayıt izi",
  "NextContribution": "Katkı beyanı ve atıf",
  "NextReport": "Kaynaklı raporlama",
  "NextAI": "Yapay zekâ modelleri ve ajanlar",
  "NextShield": "Hassas veriyi koruma",
  "NextHuman": "İnsan etkisini inceleme",
  "NextCouncil": "Bağımsız itiraz incelemesi",
  "NextEthics": "Etik kurallar ve sınırlar",
  "NextSecurity": "Güvenlik risklerini yönetme",
  "NextArchitecture": "Mimari kararlar ve bağımlılıklar",
  "NextDevOps": "Dağıtım ve geri alma",
  "NextOpenSource": "Açık kaynak ve lisans incelemesi",
  "NextHumanCenteredTransformationArchitect": "İhtiyacı insan faydasına dönüştürme",
  "NextAPI": "API sözleşmeleri ve örnekleri",
  "NextArticle": "Makale inceleme ve yayını",
  "NextSetup": "Kurulum ve modül hazırlığı",
  "NextCatalog": "Modül ve yetenek dizini",
  "NextEvidence": "Kanıt ve sürüm takibi",
  "NextVision": "Görüntü analizi ve doğrulama",
  "NextTeach": "Kişiye göre öğrenme",
  "NextCity": "Kentsel ihtiyaçları yönlendirme",
  "NextHumanAI": "İnsan merkezli dönüşüm mimarı yapay zekâsı",
  "NextLawyer": "Hukuki incelemeye yönlendirme",
  "NextLifeCoin": "Sembolik katkı takdiri",
  "NextLife-Framework": "Ortak çatı ve modül sözleşmeleri",
  "NextAgro": "Tarımda ölçüme dayalı karar",
  "NextEnergy": "Enerji üretimi ve tüketimi",
  "NextGeo": "Mekânsal veri ve haritalar",
  "NextIoT": "Cihaz ölçümlerini toplama",
  "NextWater": "Su ve sulama dengesi"
});
  const analysisSummaries=Object.freeze({
  "NextLife": "Yetkili modülleri tek çalışma alanında açar; iş kayıtları kendi modüllerinde kalır.",
  "NextDesign": "Çalışma alanının dilini, görünümünü ve düzenini kişiselleştirir; yetkileri değiştirmez.",
  "NextID": "Tek girişle yetkili hesaplar arasında geçişi ve oturumu yönetir.",
  "NextRole": "Kimin, hangi kurumda, hangi işlemi yapabileceğini belirler.",
  "NextOrg": "Kurumun birimlerini listeler ve işi doğru sorumlu birime yönlendirir.",
  "NextPerson": "Kişinin profilini ve tercihlerini yönetir; erişim yetkisi vermez.",
  "NextConfig": "Kurum ve ortam ayarlarını sürümler, gerektiğinde önceki ayara dönmeyi sağlar.",
  "NextLog": "İşlemlerin ne zaman ve hangi yetkiyle yapıldığını denetim için kaydeder.",
  "NextMonitor": "Servislerin sağlığını, bağımlılıklarını ve kesinti sonrası toparlanmasını izler.",
  "NextStorage": "Dosyaları sürümleriyle saklar ve yalnızca yetkili erişime açar.",
  "NextData": "Verinin kaynağını, birimini ve kalitesini kaydeder; paylaşılabilecek veriyi ayırır.",
  "NextArchive": "Kayıtların ne kadar saklanacağını ve nasıl geri çağrılacağını yönetir.",
  "NextIntegration": "Sistemlerin alanlarını eşler ve aktarımın alıcı tarafından kabulünü izler.",
  "NextCollect": "İzinli API akışlarından yeni veriyi belirlenen aralıklarla NextData’ya aktarır.",
  "NextSearch": "Yalnızca erişim yetkisi olan sonuçları kaynağı ve sürümüyle bulur.",
  "NextKnowledge": "Bilginin neye dayandığını gösterir ve eski ya da çelişen bilgiyi incelemeye açar.",
  "NextDocs": "Belgelerin taslağını, sürümlerini ve inceleme sürecini yönetir.",
  "NextForm": "Erişilebilir formlar sunar ve doğrulama sırasında kişinin taslağını korur.",
  "NextMessage": "Yetkili kişiler arasında iş bağlamındaki mesajları taşır ve teslimi izler.",
  "NextNotify": "Güncellemeleri seçilen kanala bildirir ve teslim durumunu gösterir.",
  "NextView": "NextData’dan gelen yetkili veriyi görselleştirir; ham veriyi değiştirmez.",
  "NextVoice": "İhtiyacı veya geri bildirimi kişinin kendi sözleriyle kaydeder; otomatik proje açmaz.",
  "NextVoiceCenter": "Bildirimleri inceler ve gerekçesiyle doğru birime yönlendirir.",
  "NextVoiceResponse": "Kişinin yanıtı görmesini, düzeltme istemesini veya kaydı yeniden açmasını sağlar.",
  "NextVote": "Yetkili topluluk onayını, seçimi ve görüş toplama amaçlı anketi birbirinden ayırır.",
  "NextSupport": "Uygulama kullanımına yardım eder; yazılım hatalarını ayrı destek kaydında izler.",
  "NextDeveloper": "Bir ihtiyacın yazılımlı ve yazılımsız çözüm yollarını karşılaştırır.",
  "NextRoadmap": "Analizi, öncelikleri, dayanakları ve kabul ölçütlerini tek yerde tutar.",
  "NextAgora": "Görüşleri, gerekçeleri ve itirazları bir araya getirir; tartışma tek başına karar değildir.",
  "NextProject": "Projenin kapsamını, sorumlusunu, aşamalarını ve teslim planını yönetir.",
  "NextTask": "Atanan işi sorumlusu, teslim ölçütü ve yeniden açma yoluyla izler.",
  "NextCode": "Kod değişikliğini, incelemeyi ve gerektiğinde geri alınabilir sürümü yönetir.",
  "NextResult": "Teslimden ayrı olarak, çözümün insanlar üzerindeki etkisini değerlendirir.",
  "NextFlow": "Bir işin hangi adımda ve hangi koşulla ilerleyeceğini yönetir.",
  "NextApproval": "Yetkili insanın hangi sürümü neden onayladığını veya reddettiğini belgeler.",
  "NextAudit": "Kararları ve işlemleri bağımsız olarak inceler ve bulguları takibe alır.",
  "NextLedger": "Kişisel içeriği eklemeden kayıt özetinin sonradan doğrulanabilmesini sağlar.",
  "NextContribution": "Kişinin katkısını beyan etmesini, atfını ve görünürlük tercihini yönetmesini sağlar.",
  "NextReport": "Planı, yapılan işi ve ölçülen etkiyi kaynaklarıyla ayrı ayrı raporlar.",
  "NextAI": "Onaylı model ve ajanları bağlar; analiz ve taslak üretimine altyapı sağlar.",
  "NextShield": "Hassas veriyi filtreler veya maskeler; koruma yoksa aktarımı durdurur.",
  "NextHuman": "Çözümün kime yarar sağladığını, kime ek yük getirdiğini inceler.",
  "NextCouncil": "İtirazları bağımsız değerlendirir ve gerekçeli kararın izini tutar.",
  "NextEthics": "Etik ilkeleri ve istisna sınırlarını tanımlar; temel korumaların aşılmasını önler.",
  "NextSecurity": "Savunma risklerini, yetkili düzeltmeleri ve kalan riski izler.",
  "NextArchitecture": "Mimari seçenekleri, bağımlılıkları ve güvenli geçiş planlarını değerlendirir.",
  "NextDevOps": "Dağıtımı, işletim kanıtlarını ve önceki sürüme dönme yolunu yönetir.",
  "NextOpenSource": "Açık kaynak bileşenlerinin lisansını, kaynağını ve sürümünü inceler.",
  "NextHumanCenteredTransformationArchitect": "İnsan ihtiyacını tanımlar, seçenekleri tartıştırır ve elde edilen faydayı sorgular.",
  "NextAPI": "API sözleşmelerini ve örnek sonuçları gösterir; sorunları ilgili servis sahibine yönlendirir.",
  "NextArticle": "Makalenin sürümlerini, kanıta dayalı incelemesini ve insan onaylı yayınını yönetir.",
  "NextSetup": "Modüllerin kurulumunu, sağlık kontrolünü ve geri alma planını yönetir.",
  "NextCatalog": "Hangi modülün ne yapabildiğini, sahibini ve bağımlılıklarını listeler.",
  "NextEvidence": "Kanıtın türünü, kaynağını ve sürümünü kaydeder; paylaşımı izinle sınırlar.",
  "NextVision": "Görüntüden incelenebilir bulgular çıkarır ve belirsizliği insan doğrulamasına bırakır.",
  "NextTeach": "Kişinin bilgi açığına göre öğrenme yolu sunar ve öğrenilenleri teyit eder.",
  "NextCity": "Kentsel ihtiyacı yetkili kuruma yönlendirir ve sonucun yurttaşa bildirilmesini izler.",
  "NextHumanAI": "Yetkili ajanlarla analiz ve taslak hazırlar; kararı insan verir.",
  "NextLawyer": "Hukuki konuyu uzman incelemesine hazırlar; uzman kararı yerine geçmez.",
  "NextLifeCoin": "İnsan katkısını sembolik olarak tanır; ödeme veya erişim yetkisi sağlamaz.",
  "NextLife-Framework": "Modüllerin ortak sözleşmelerini ve sürümler arası uyumluluğu tanımlar.",
  "NextAgro": "Saha ölçümlerinden tarımsal seçenekler üretir ve uzmana sunar.",
  "NextEnergy": "Enerji üretimini ve tüketimini karşılaştırır; tahmini gerçek ölçümden ayırır.",
  "NextGeo": "Mekânsal katmanları kaynaklarıyla gösterir; mülkiyet hakkı belirlemez.",
  "NextIoT": "Cihazlardan gelen ölçümleri zaman ve birim bilgisiyle kaydeder.",
  "NextWater": "Su miktarını ve sulama dengesini değerlendirir; cihazlara komut vermez."
});
  const analysisName=m=>m.name+" · "+analysisRoles[m.name];
  function renderModuleLinks(m){
    const directed=new Set(links.flatMap(edge=>edge.from===m.name?[edge.to]:edge.to===m.name?[edge.from]:[]));
    const otherModules=list.filter(x=>x!==m);
    const group=(modules,kind)=>{
      const ul=el('ul','analysis-module-links');ul.dataset.kind=kind;
      for(const item of modules){
        const li=el('li'),a=el('a',null,analysisName(item));a.href='#'+idPart(item.name);
        a.addEventListener('click',event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          event.preventDefault();readingAnalysis=true;go(item.name);
        });
        li.append(a);ul.append(li);
      }
      return ul;
    };
    const div=el('div'),more=el('details','analysis-other-modules'),others=otherModules.filter(x=>!directed.has(x.name));
    if(m.name==='NextLife'){
      div.append(el('p',null,'NextLife platformun çekirdeğidir. Katalogdaki tüm modüller bu çalışma alanına bağlıdır; bu, her birinin etkin veya doğrulanmış olduğu anlamına gelmez.'));
      div.append(group(otherModules,'core'));
      return div;
    }
    div.append(group(otherModules.filter(x=>directed.has(x.name)),'direct'));
    more.append(el('summary',null,'Diğer modüller ('+others.length+')'),group(others,'directory'));
    div.append(more);return div;
  }
  function syncAnalysisDetails(){
    $('analysis-details').open=variant==='detailed';
  }
  function renderAnalysis(m){
    const i=list.indexOf(m), dl=el('dl','analysis-facts');
    const functions=el('ul');
    m.functions.forEach(value=>functions.append(el('li',null,value)));
    const facts=[['Ne işe yarar?',functions],['Sorumluluk sınırı',m.boundary],['Sonraki adım ve devir',m.handoff]];
    facts.push(['Bağlantılı modüller',renderModuleLinks(m)]);
    facts.push(['Kabul ölçütü',analysis.acceptance[m.name]]);
    for(const [label,value] of facts){
      const dd=el('dd');dd.append(value);dl.append(el('dt',null,label),dd);
    }
    $('analysis-module').textContent=analysisName(m);
    $('analysis-summary').textContent=analysisSummaries[m.name];
    syncAnalysisDetails();
    $('analysis-body').replaceChildren(dl);
    const sourceLink=$('analysis-source');
    const file=i<source.items.length?'R18-Design-Basis.tr.md':'additional-surfaces.tr.json';
    sourceLink.href=new URL(file,sourceLink.href).href;
    $('analysis-position').textContent=(i+1)+' / '+list.length;
    for(const [id,label,neighbor] of [['analysis-prev','Önceki',list[i-1]],['analysis-next','Sonraki',list[i+1]]]){
      const control=$(id);
      control.disabled=!neighbor;
      control.textContent=neighbor?label+': '+neighbor.name:label;
    }
    $('analysis-footer').hidden=false;
    if(readingAnalysis){readingAnalysis=false;$('analysis-module').focus();}
  }
  function select(){
    const next=selectedId();
    selected=byId.has(next)?next:'NextDeveloper';
    const module=byId.get(selected), designLink=$('module-design-link');
    $('module-review-heading').textContent=module.name+' tasarımını incele';
    designLink.href='#'+idPart(module.name);
    const designLabel=designLink.querySelector('strong');
    const nameParts=module.name.split(/(?<=[a-z])(?=[A-Z])/);
    designLabel.replaceChildren('3. '+nameParts[0]);
    for(const part of nameParts.slice(1))designLabel.append(el('wbr'),part);
    designLabel.append(' tasarımı');
    designLink.querySelector('span').textContent=module.design.title;
    $('module-review').hidden=false;
    renderList();updateRoute();renderStage();renderAnalysis(module);
  }
  const loadJson=(path)=>fetch(path,{credentials:'same-origin',cache:'no-cache'}).then(r=>{
    if(!r.ok)throw Error('Tasarım kaydı bulunamadı');return r.json();
  });
  Promise.all([loadJson('./catalog.json'),loadJson('./module-analysis.json')]).then(([data,details])=>{
    if(data.items.length!==60||details.additional.length!==6)throw Error('Tasarım kapsamı eksik');
    source=data;analysis=details;
    list=[...data.items,...details.additional.map((m,i)=>({...m,order:61+i}))];byId=new Map(list.map(m=>[m.name,m]));
    if(byId.size!==66||list.some(m=>!analysis.acceptance[m.name]))throw Error('Kabul kapsamı eksik');
    links=window.NextDesignIntegration.connections(list);
    $('family').append(new Option('Tümü',''));
    Object.entries(groups).forEach(([k,v])=>$('family').append(new Option(v,k)));
    $('search').addEventListener('input',renderList);$('family').addEventListener('change',renderList);
    for(const mode of ['simple','detailed'])$(mode).addEventListener('click',()=>{variant=mode;persist();renderStage();syncAnalysisDetails()});
    document.querySelector('.skip-link').addEventListener('click',(event)=>{event.preventDefault();$('workspace').focus();});
    $('module-design-link').addEventListener('click',(event)=>{event.preventDefault();$('stage').focus();});
    for(const [id,offset] of [['analysis-prev',-1],['analysis-next',1]])$(id).addEventListener('click',()=>{
      const target=list[list.indexOf(byId.get(selected))+offset];
      if(target){readingAnalysis=true;go(target.name);}
    });
    const analysisDetails=$('analysis-details');
    analysisDetails.addEventListener('toggle',()=>{
      analysisDetails.querySelector('summary').textContent=analysisDetails.open?'Ayrıntıları kapat':'Ayrıntıları aç';
    });
    addEventListener('hashchange',select);
    select();
    for(const mode of ['simple','detailed'])$(mode).disabled=false;
    $('app').setAttribute('aria-busy','false');
  }).catch(()=>{
    $('app').setAttribute('aria-busy','false');
    $('stage').replaceChildren(el('p','example','Tasarım kataloğu yüklenemedi. Sayfayı yeniden açmayı deneyin.'));
  });
})();

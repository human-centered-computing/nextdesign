(function(){
  'use strict';
  const c=globalThis.NextAgoraDraftCore;
  const $=id=>document.getElementById(id);
  let catalog, active, current, photo, photoURL, zipURL, reviewing, generation=0, photoGeneration=0;
  const draftId=()=> 'human-draft-'+[...crypto.getRandomValues(new Uint8Array(8))].map(v=>v.toString(16).padStart(2,'0')).join('');
  const element=(tag,value)=>{const x=document.createElement(tag);if(value)x.textContent=value;return x;};
  function addOption(select,label,value){const option=element('option',label);option.value=value;select.append(option);}
  for(const [id,names] of Object.entries(c.lanes))addOption($('lane'),names[0],id);
  $('github-review').href=c.githubReview;$('fork').href=c.githubFork;
  const drafts=new Map();
  function capture(){
    if(!active)return;
    drafts.set(active.topic.id+'/'+active.topic.round,{lane:$('lane').value,title:$('title').value,text:$('body').value,photo});
  }
  function revokeDraft(){if(zipURL)URL.revokeObjectURL(zipURL);zipURL=null;$('download').removeAttribute('href');$('handoff').hidden=true;}
  function resetPhoto(){
    if(photoURL)URL.revokeObjectURL(photoURL); photoURL=null;photo=null;
    $('image').value='';$('attachment').removeAttribute('src');$('preview-image').removeAttribute('src');
    $('attachment-preview').hidden=true;$('preview-image').hidden=true;$('remove-image').hidden=true;
  }
  function showPhoto(blob){
    if(photoURL)URL.revokeObjectURL(photoURL);
    photo=blob;photoURL=blob?URL.createObjectURL(blob):null;
    if(blob){$('attachment').src=photoURL;$('attachment-preview').hidden=false;$('remove-image').hidden=false;}
    else resetPhoto();
  }
  function restore(){
    const d=active&&drafts.get(active.topic.id+'/'+active.topic.round);
    $('lane').value=d?.lane??'';$('title').value=d?.title??'';$('body').value=d?.text??'';
    showPhoto(d?.photo);
  }
  function showPrior(prior, first) {
    $('prior-list').replaceChildren();
    $('prior-status').textContent=prior?'Her bölümü ayrı okuyabilir veya ayrı kopyalayabilirsin.':first?
      'Bu ilk tur: önceki tur bulunmuyor.':'Önceki turun altı bölümü henüz doğrulanmadı.';
    if(!prior)return;
    for(const s of prior.sections){
      const card=element('article');card.className='prior-card';
      const detail=element('details');const summary=element('summary',s.title);
      const span=element('pre',s.text);span.className='prior-text';detail.append(summary,span);
      const actions=element('div');actions.className='actions';
      const button=element('button','Kopyala');button.type='button';button.className='secondary';
      button.setAttribute('aria-label',s.title+' metnini kopyala');
      const source=element('a','Sabit kaynağı aç');source.href=s.source;source.target='_blank';source.rel='noopener noreferrer';
      const status=element('p');status.setAttribute('role','status');
      button.addEventListener('click',async ()=>{
        try{await navigator.clipboard.writeText(s.text);status.textContent='Kopyalandı.';}
        catch{
          const fallback=element('textarea');fallback.readOnly=true;fallback.value=s.text;
          fallback.setAttribute('aria-label',s.title);
          actions.after(fallback);fallback.focus();fallback.select();button.disabled=true;
          status.textContent='Kopyalamak için seçili metinde Ctrl+C veya ⌘C kullan.';
        }
      });
      actions.append(button,source);card.append(detail,actions,status);$('prior-list').append(card);
    }
  }
  function leaveReview(){
    current=null;revokeDraft();$('edit').hidden=false;$('preview').hidden=true;$('topic').disabled=!catalog;
    $('review-state').textContent='';localFocus=$('title');localFocus.focus();
  }
  let localFocus;
  $('back').addEventListener('click',leaveReview);
  $('topic').addEventListener('change',async ()=>{
    const ticket=++generation;
    photoGeneration++;capture();active=null;
    $('fields').disabled=true;$('round-link').hidden=true;$('edit-status').textContent='';
    $('form-error').textContent='';$('round-state').textContent='Tur doğrulanıyor…';
    $('prior-list').replaceChildren();$('prior-status').textContent='';
    resetPhoto(); restore();
    try{
      const data=await c.loadRound(catalog,$('topic').value);
      if(ticket!==generation)return;active=data;restore();
      $('round-state').textContent=data.topic.round+' · '+(data.open?'İnsan katkısına açık':'Yalnız okuma');
      $('round-link').href=data.source;$('round-link').hidden=false;
      showPrior(data.prior,data.topic.round==='rand-0001');
      $('fields').disabled=!data.open;
      if(!data.open)$('edit-status').textContent='Bu turun katkıya açık olduğu doğrulanamadı. Düzenleme kapalı.';
    }catch{
      if(ticket!==generation)return;
      $('round-state').textContent='Tur verisi okunamadı.';$('edit-status').textContent='Katkı hazırlama durduruldu.';
    }
  });
  $('remove-image').addEventListener('click',()=>{photoGeneration++;resetPhoto();capture();$('form-error').textContent='';});
  $('image').addEventListener('change',async ()=>{
    const f=$('image').files[0];if(!f)return;
    const ticket=++photoGeneration; const target=active; resetPhoto();
    $('form-error').textContent='Görsel yerelde hazırlanıyor…';$('fields').disabled=true;
    try{const image=await c.sanitizeImage(f);if(ticket!==photoGeneration||target!==active)return;
      showPhoto(image);capture();$('form-error').textContent='';}
    catch{if(ticket===photoGeneration)$('form-error').textContent='Görsel okunamadı. Küçük bir PNG ya da JPEG seç.';}
    finally{if(ticket===photoGeneration)$('fields').disabled=!active?.open;}
  });
  $('draft').addEventListener('submit',e=>{
    e.preventDefault();
    $('form-error').textContent='';
    if(!active?.open)return;
    try{
      const id=draftId();
      current=c.contribution({topic:active.topic.id,round:active.topic.round,lane:$('lane').value,
        title:$('title').value,text:$('body').value,prior:active.prior?.sourceCommit,
        revision:catalog.revision,id,language:'tr',image:!!photo});
      capture();revokeDraft();
      $('preview-meta').textContent=active.topic.id+' · '+active.topic.round+' · '+c.lanes[current.manifest.lane][0]+' · İnsan katkısı';
      $('preview-heading').textContent=$('title').value.trim();$('preview-body').textContent=$('body').value.trim();
      $('preview-image').hidden=!photoURL;
      if(photoURL)$('preview-image').src=photoURL;
      $('consent').checked=false;$('confirm').disabled=true;$('review-state').textContent='';
      $('edit').hidden=true;$('preview').hidden=false;$('topic').disabled=true;$('preview-title').focus();
    }catch{$('form-error').textContent='Bir hat seçip başlık ve görüş metnini gir.';}
  });
  $('consent').addEventListener('change',()=>{$('confirm').disabled=reviewing||!$('consent').checked;});
  $('confirm').addEventListener('click',async ()=>{
    if(reviewing||!current||!$('consent').checked)return;
    reviewing=true;$('confirm').disabled=true;$('consent').disabled=true;$('back').disabled=true;
    $('review-state').textContent='Turun güncel sürümü doğrulanıyor…';revokeDraft();
    try{
      if(!await c.stillCurrent(catalog.revision)) {
        $('review-state').textContent='Tartışma sürümü değişti. Bu taslak GitHub’a hazırlanmadı. Yenilemeden önce metnini kopyalayabilirsin.';
        return;
      }
      const note='GitHub’da bu dosyaları bir çalışma dalına ekleyip taslak pull request açın. Ana dala doğrudan yazmayın.\n\n'
        +'Review: rolu insan olarak doğrula; etkin tur ve hat seçimini kontrol et; gerekirse ROUND.json dizin kaydını insan incelemesinde tamamla. Bu ZIP paylaşım onayı veya kimlik kanıtı değildir.\n';
      const files=[['REVIEW-README.txt',c.byte(note)],['review-draft.json',c.byte(JSON.stringify(current.manifest,null,2)+'\n')],
        [current.markdownPath,c.byte(current.body)]];
      if(photo&&current.media)files.push([current.media,new Uint8Array(await photo.arrayBuffer())]);
      zipURL=URL.createObjectURL(c.zip(files));$('download').href=zipURL;
      $('handoff').hidden=false;$('review-state').textContent='İnceleme paketi hazır. Hiçbir kayıt GitHub’a yazılmadı.';
    }catch{$('review-state').textContent='Turun güncelliği doğrulanamadı. GitHub’a hiçbir kayıt gönderilmedi.';}
    finally{reviewing=false;$('consent').disabled=false;$('back').disabled=false;$('confirm').disabled=!$('consent').checked;}
  });
  (async()=>{
    try{
      catalog=await c.loadCatalog();
      for(const topic of [...catalog.topics].reverse())addOption($('topic'),topic.id+' · '+topic.title.tr,topic.id);
      $('topic').disabled=false;$('topic').dispatchEvent(new Event('change'));
    }catch{$('round-state').textContent='Açık konu listesi GitHub’dan okunamadı. Biraz sonra tekrar dene.';}
  })();
})();

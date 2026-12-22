'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const base = path.resolve(__dirname,'../public/assets/nextdesign/r18-workspaces');
const read = name=>fs.readFileSync(path.join(base,name),'utf8');
const catalog = JSON.parse(read('catalog.json'));
const analysis = JSON.parse(read('module-analysis.json'));
const items = [...catalog.items,...analysis.additional];
const {connections,preview} = require(path.join(base,'integration-model.js'));
const edges = connections(items);
const allowed = {caseId:'ÖR-TEST-01',currentRevision:'r2',requestedRevision:'r2',fromInstitution:'örnek',toInstitution:'örnek',permitted:true,personal:false,specialPermission:false,receiverAccepted:true,protected:true,shieldAvailable:true,decisionType:'binding-group'};

test('all 60 documented surfaces and six supplemental analyses have a design and acceptance criterion', () => {
 assert.equal(catalog.counts.catalog,60); assert.equal(analysis.additional.length,6);
 assert.equal(new Set(items.map(m=>m.name)).size,66);
 for(const m of items){
   assert.ok(m.functions.length&&m.boundary&&m.handoff&&m.design.title&&analysis.acceptance[m.name],m.name);
   assert.equal(m.design.sample.length,3,m.name);
   assert.ok(edges.some(e=>e.from===m.name||e.to===m.name),m.name+' bağlantısı yok');
 }
});
test('each directed connection preserves synthetic reference; denies permissions, other institutions, old revision and private data', () => {
 assert.ok(edges.length>=100);
 assert.equal(new Set(edges.map(e=>e.from+'→'+e.to)).size,edges.length);
 for(const e of edges){
   const correct=preview(e,allowed);
   assert.deepEqual(correct,{state:'preview',reference:'ÖR-TEST-01 / r2',from:e.from,to:e.to},e.from+'→'+e.to);
   for(const [patch,expected] of [
     [{permitted:false},'denied'],[{toInstitution:'başka'},'denied'],[{requestedRevision:'r1'},'stale'],
     [{personal:true},'private'],[{receiverAccepted:false},'pending'],[{caseId:'real-record'},'invalid']]){
     const r=preview(e,{...allowed,...patch});
     assert.deepEqual(r,{state:expected},e.from+'→'+e.to);
   }
 }
});
test('collective binding decision, survey and NextShield failure follow distinct rules', () => {
 const find=(a,b)=>edges.find(e=>e.from===a&&e.to===b);
 for(const type of ['survey','election'])assert.equal(preview(find('NextVote','NextProject'),{...allowed,decisionType:type}).state,'not-approval');
 assert.equal(preview(find('NextVote','NextProject'),allowed).state,'preview');
 assert.equal(preview(find('NextAI','NextShield'),{...allowed,shieldAvailable:false}).state,'blocked');
 assert.ok(find('NextWater','NextData'));
});
async function ui(){
 const dom=new JSDOM(read('index.html'),{url:'http://nextlife.localhost/assets/nextdesign/r18-workspaces/index.html',runScripts:'outside-only'});
 const calls=[];
 dom.window.fetch=async(name)=>{calls.push(name); return {ok:true,json:async()=>JSON.parse(read(name.slice(2)))};};
 for(const script of ['integration-model.js','workspace.js','trial.js'])dom.window.eval(read(script));
 await new Promise(resolve=>setImmediate(resolve));
 return {dom,document:dom.window.document,calls};
}
test('all 66 designs open, maintain red sample labels and keep one case across both views', async () => {
 const {dom,document:d,calls}=await ui();
 try {
  assert.equal(d.querySelectorAll('#module-list button').length,66);
  for(const m of items){
   dom.window.history.replaceState(null,'','#'+encodeURIComponent(m.name));
   dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
   assert.equal(d.getElementById('crumb').textContent,m.name);
   assert.equal(d.querySelectorAll('.cards .card:first-child .example').length,3);
   assert.ok([...d.querySelectorAll('.cards .card:first-child .example')].every(e=>e.textContent==='(Örnek veri)'));
   assert.ok(d.getElementById('connection-select').options.length>0);
   const before=d.querySelector('.casebox p').textContent;
   assert.equal(d.querySelector('#stage .view-summary').textContent.startsWith('Sade görünüm'),true);
   assert.equal(d.querySelector('#stage .module-boundary').textContent,'Kapsam ve sınır: '+m.boundary);
   assert.equal(d.querySelector('#stage .detail-cards'),null);
   d.getElementById('detailed').click();
   assert.equal(d.querySelector('#stage .view-summary').textContent.startsWith('Ayrıntılı görünüm'),true);
   assert.ok(d.querySelector('#stage > .hero + .detail-cards'));
   assert.ok(d.getElementById('stage').textContent.includes(analysis.acceptance[m.name]));
   assert.equal(d.querySelector('.casebox p').textContent,before);
   d.getElementById('simple').click();
  }
  const galleryCss=read('workspace.css');
  assert.match(galleryCss,/#9b262b/i);
  assert.deepEqual(calls,['./catalog.json','./module-analysis.json']);
 }finally {dom.window.close();}
});
test('three separate entry flows; NextWater via NextData, no personal item or outgoing request', async () => {
 const {dom,document:d,calls}=await ui();
 const click=(q)=>d.querySelector(q).click();
 const submit=()=>d.querySelector('#trial-form').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));
 const change=(q,v)=>{const e=d.querySelector(q);e.value=v;e.dispatchEvent(new dom.window.Event('change',{bubbles:true}));};
 try{
  assert.deepEqual([...d.querySelectorAll('.trial-choice')].map(b=>b.dataset.flow),['voice','support','project']);
  click('#trial-fill');const voice=d.querySelector('#trial-text').value;assert.equal(voice,'Kuyruk kısaldı ama kayıt olamadım; nedenini bilmiyorum.');submit();
  assert.equal(d.querySelector('#trial-output blockquote').textContent,voice);
  assert.match(d.querySelector('#trial-output').textContent,/ÖR-VOICE-01/);
  const options=[...d.querySelector('#trial-data-select').options].map(x=>x.value);
  assert.ok(!options.some(value=>value.startsWith('ND-PERSONAL')));
  assert.match(d.querySelector('.trial-privacy-note').textContent,/Kişisel veriler alınamaz.*özel izne tabidir/);
  assert.equal(d.querySelector('#trial-data-select').size,options.length);
  for(const [id,message,mean] of [
   ['ND-VOICE-04',/öğrenci ifadeleri ve kimlikleri yok/,6],
   ['ND-SUPPORT-05',/destek kayıtlarının içeriği yok/,4],
   ['ND-CALL-06',/15 dakikalık toplu örnekler/,10],
   ['ND-VOTE-07',/onay kararı değildir/,24]]){
   change('#trial-data-select',id);
   assert.match(d.querySelector('#trial-data-preview').textContent,message);
   click('#trial-data-analyze');
   assert.ok(d.querySelector('#trial-data-analysis').textContent.includes('Ortalama: '+mean+' '));
  }

  change('#trial-data-select','ND-WATER-03');assert.equal(d.querySelector('#trial-data-add'),null);
  change('#trial-data-select','ND-WATER-01');
  click('#trial-data-analyze');assert.match(d.querySelector('#trial-data-analysis').textContent,/62.*ND-WATER-01 \/ r2/);
  click('#trial-data-add');assert.match(d.querySelector('#trial-data-refs').textContent,/ND-WATER-01 \/ r2/);
  click('[data-flow="support"]');assert.equal(d.querySelector('#trial-text').value,'');
  click('#trial-fill');const support=d.querySelector('#trial-text').value;assert.match(support,/NextNotify 1\.4\.2.*Beklenen:/);submit();assert.match(d.querySelector('#trial-output').textContent,/ÖR-SUPPORT-01/);
  assert.equal(d.querySelector('#trial-data-refs').children.length,0);
  click('[data-flow="project"]');click('#trial-fill');d.querySelector('#trial-impact').value='';submit();
  assert.ok(d.querySelector('#trial-output').hidden);
  click('#trial-fill');const project=d.querySelector('#trial-text').value;
  assert.equal(new Set([voice,support,project]).size,3);
  assert.ok([voice,support,project].every(t=>t.length<=600));
  assert.match(project,/Kapsam:[^\n]+\nPlan:[^\n]+\nSorumlu:/);
  submit();assert.match(d.querySelector('#trial-output').textContent,/%30.*%90/);
  assert.match(d.querySelector('#trial-output').textContent,/İnsan incelemesi gerekir/);
  click('[data-flow="voice"]');assert.equal(d.querySelector('#trial-text').value,voice);
  assert.equal(d.querySelector('#trial-data-refs').children.length,1);
  change('#connection-scenario','stale');click('.connection-controls button');
  assert.match(d.querySelector('.connection-result').textContent,/eski onay kullanılmadı/);
  assert.deepEqual(calls,['./catalog.json','./module-analysis.json']);
 }finally{dom.window.close();}
});

test('all 66 views expose the review steps and focus their own design without changing the selected module', async () => {
 const {dom,document:d}=await ui();
 try {
  const nav=d.getElementById('module-review');
  for(const m of items){
   const hash='#'+encodeURIComponent(m.name);
   dom.window.history.replaceState(null,'',hash);
   dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
   assert.equal(nav.hidden,false,m.name);
   assert.equal(nav.querySelector('h2').textContent,m.name+' tasarımını incele');
   const links=[...nav.querySelectorAll('a')];
   assert.deepEqual(links.map(a=>a.getAttribute('href')),[
    'https://github.com/human-centered-computing/nextroadmap/pull/136/files',
    'https://github.com/human-centered-computing/nextagora/pull/68/files',hash]);
   assert.equal(links[2].querySelector('strong').textContent,'3. '+m.name+' tasarımı');
   assert.equal(links[2].querySelector('span').textContent,m.design.title);
   links[2].focus();
   links[2].click();
   assert.equal(d.activeElement.id,'stage',m.name);
   assert.equal(d.getElementById('crumb').textContent,m.name);
   assert.equal(dom.window.location.hash,hash);
  }
 } finally { dom.window.close(); }
});
test('analysis footer shows the selected module in both views and supports sequential reading', async () => {
 const {dom,document:d,calls}=await ui();
 const select=m=>{
  dom.window.history.replaceState(null,'','#'+encodeURIComponent(m.name));
  dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
 };
 try {
  const footer=d.getElementById('analysis-footer');
  const pick=id=>d.getElementById(id);
  assert.equal(footer.hidden,false);
  assert.equal(pick('analysis-details').open,false);
  for(const [i,m] of items.entries()){
   select(m);
   const heading=pick('analysis-module').textContent;
   assert.equal(pick('analysis-details').open,false,m.name);
   assert.ok(pick('analysis-summary').textContent.endsWith('.'),m.name);
   if(m.name==='NextHumanAI')assert.match(pick('analysis-summary').textContent,/kararı insan verir/);
   pick('analysis-details').open=true;
   assert.ok(pick('analysis-details').contains(pick('analysis-body')));
   assert.ok(heading.startsWith(m.name+' · '));
   assert.ok(heading.split(' · ')[1].length>0,m.name);
   if(m.name==='NextLife')assert.equal(heading,'NextLife · Çekirdek');
   if(m.name==='NextDesign')assert.equal(heading,'NextDesign · Kişiselleştirilebilir tasarım');
   if(m.name==='NextID')assert.equal(heading,'NextID · Çok hesap, tek giriş');
   const moduleLinks=[...footer.querySelectorAll('.analysis-module-links a')];
   assert.equal(moduleLinks.length,65,m.name);
   assert.deepEqual(new Set(moduleLinks.map(a=>a.getAttribute('href'))),new Set(items.filter(x=>x!==m).map(x=>'#'+encodeURIComponent(x.name))));
   const direct=new Set(edges.flatMap(e=>e.from===m.name?[e.to]:e.to===m.name?[e.from]:[]));
   if(m.name==='NextLife')assert.equal(footer.querySelectorAll('[data-kind=core] a').length,65);
   else assert.deepEqual(new Set([...footer.querySelectorAll('[data-kind=direct] a')].map(a=>decodeURIComponent(a.getAttribute('href').slice(1)))),direct);
   assert.equal(pick('analysis-position').textContent,(i+1)+' / 66');
   assert.equal(pick('analysis-next').textContent,items[i+1]?'Sonraki: '+items[i+1].name:'Sonraki');
   assert.equal(pick('analysis-prev').textContent,items[i-1]?'Önceki: '+items[i-1].name:'Önceki');
   assert.deepEqual([...footer.querySelectorAll('.analysis-facts > dd:first-of-type li')].map(n=>n.textContent),m.functions);
   const facts=[...footer.querySelectorAll('dd')].map(n=>n.textContent);
   assert.ok(facts.includes(m.boundary)&&facts.includes(m.handoff)&&facts.includes(analysis.acceptance[m.name]),m.name);
   assert.ok(pick('analysis-source').href.endsWith(i<60?'R18-Design-Basis.tr.md':'additional-surfaces.tr.json'));
   const before=pick('analysis-body').textContent;
   pick('analysis-details').open=false;
   pick('detailed').click();
   assert.equal(pick('analysis-details').open,true,m.name);
   assert.equal(pick('analysis-body').textContent,before);
   pick('simple').click();
   assert.equal(pick('analysis-details').open,false,m.name);
  }
  assert.equal(pick('analysis-next').disabled,true);
  select(items[0]);
  assert.equal(pick('analysis-prev').disabled,true);
  const changed=new Promise(resolve=>dom.window.addEventListener('hashchange',resolve,{once:true}));
  pick('analysis-next').click();
  await changed;
  assert.equal(pick('analysis-module').textContent,'NextDesign · Kişiselleştirilebilir tasarım');
  assert.equal(d.activeElement.id,'analysis-module');
  pick('detailed').click();
  select(items[2]);
  assert.equal(pick('analysis-details').open,true);
  pick('simple').click();
  assert.equal(pick('analysis-details').open,false);
  assert.deepEqual(calls,['./catalog.json','./module-analysis.json']);
 } finally {dom.window.close();}
});

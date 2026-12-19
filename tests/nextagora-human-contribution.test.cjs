const {test}=require('node:test');
const assert=require('node:assert/strict');
const core=require('../public/assets/nextagora/human-contribution/core.js');
const topic='NA-00000000991', revision='a'.repeat(40), earlier='b'.repeat(40);
const makePrevious=()=>({schemaVersion:1,sourceCommit:earlier,
  sections:core.priorIds.map(id=>({id,title:'Title '+id,text:'Synthetic '+id,sourcePath:topic+'/rands/rand-0001/'+id+'.md'}))});
test('previous package carries each lane and report individually with immutable source links',()=>{
 const p=core.parsePrevious(makePrevious(),topic,'rand-0002');
 assert.deepEqual(p.sections.map(x=>x.id),core.priorIds);
 assert.ok(p.sections.every(x=>x.source.includes('/blob/'+earlier+'/')&&x.text==='Synthetic '+x.id));
});
test('a partial, duplicate, stale-path, or unpinned package is unavailable',()=>{
 for(const kind of ['partial','duplicate','wrong-round','traversal','unversioned']){
   const p=makePrevious();
   if(kind==='partial')p.sections.pop();
   if(kind==='duplicate')p.sections[0]=p.sections[1];
   if(kind==='wrong-round')p.sections[0].sourcePath=p.sections[0].sourcePath.replace('rand-0001','rand-0002');
   if(kind==='traversal')p.sections[0].sourcePath=p.sections[0].sourcePath.replace('rand-0001/','rand-0001/../');
   if(kind==='unversioned')p.sourceCommit='main';
   assert.throws(()=>core.parsePrevious(p,topic,'rand-0002'));
 }
});
test('review artifact is explicitly HUMAN, in exactly one lane, with safe paths and no credential',()=>{
 const data={topic,round:'rand-0002',lane:'free-center',title:'A safe question',text:'Some text',
   revision,id:'human-draft-0011223344556677',language:'tr',image:true,prior:earlier};
 const p=core.contribution(data);
 assert.equal(p.manifest.contributionRole,'human');
 assert.equal(p.manifest.selection,'explicit');
 assert.equal(p.manifest.status,'review-draft');
 assert.ok(p.markdownPath.includes('/free-center/human-draft-'));
 assert.ok(p.body.includes('human-draft-0011223344556677.png'));
 assert.ok(!JSON.stringify(p).match(/api[_ -]?key|access[_ -]?token/i));
 assert.throws(()=>core.contribution({...data,lane:'..'}));
 assert.throws(()=>core.contribution({...data,text:' '}));
});
test('image header gate accepts only bounded raster dimensions and refuses SVG and oversized images',()=>{
 const png=Uint8Array.from([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1]);
 assert.deepEqual(core.imageInfo(png),{w:1,h:1,mime:'image/png'});
 assert.throws(()=>core.imageInfo(core.byte('<svg/>')));
 png[16]=1;assert.throws(()=>core.imageInfo(png));
});
test('offline ZIP contains local review bytes and refuses traversal',async()=>{
 const blob=core.zip([['review.txt',core.byte('TEST ONLY')]]);
 assert.equal(blob.type,'application/zip');
 const bytes=Buffer.from(await blob.arrayBuffer());
 assert.equal(bytes.readUInt32LE(0),0x04034b50);
 assert.ok(bytes.includes(Buffer.from('TEST ONLY')));
 assert.equal(bytes.readUInt32LE(bytes.length-22),0x06054b50);
 assert.throws(()=>core.zip([['../untrusted.txt',core.byte('no')]]));
});
test('public catalog resolves latest round from committed source and does not open unverified old rounds',async(t)=>{
 const tree='c'.repeat(40);const other='NA-00000000992';
 const files=[topic+'/discussion.json',topic+'/rands/rand-0001/README.md',topic+'/rands/rand-0002/README.md',topic+'/rands/rand-0002/ROUND.json',
    topic+'/rands/rand-0002/previous-round.json',other+'/discussion.json',other+'/rands/rand-0001/README.md'];
 const snapshot={
  'https://api.github.com/repos/human-centered-computing/nextagora/commits/main':{sha:revision,commit:{tree:{sha:tree}}},
  ['https://api.github.com/repos/human-centered-computing/nextagora/git/trees/'+tree+'?recursive=1']:
   {truncated:false,tree:files.map(path=>({type:'blob',path}))}
 };
 const raw='https://raw.githubusercontent.com/human-centered-computing/nextagora/'+revision+'/';
 snapshot[raw+topic+'/discussion.json']={id:topic,title:{en:'Fixture',tr:'Örnek'},discussionStatus:'open'};
 snapshot[raw+topic+'/rands/rand-0002/ROUND.json']={topic,round:'rand-0002',status:'open'};
 snapshot[raw+topic+'/rands/rand-0002/previous-round.json']=makePrevious();
 snapshot[raw+other+'/discussion.json']={id:other,title:{en:'Older'},discussionStatus:'paused'};
 t.mock.method(globalThis,'fetch',async(url,options)=>{
   assert.equal(options.credentials,'omit'); assert.ok(!options.body);
   return new Response(JSON.stringify(snapshot[url]),{status: url in snapshot ? 200:404});
 });
 const catalog=await core.loadCatalog();
 assert.equal(catalog.topics[0].round,'rand-0002');
 assert.equal((await core.loadRound(catalog,topic)).open,true);
 assert.equal((await core.loadRound(catalog,other)).open,false);
 assert.equal(await core.stillCurrent(revision),true);
 snapshot['https://api.github.com/repos/human-centered-computing/nextagora/commits/main'].sha='d'.repeat(40);
 assert.equal(await core.stillCurrent(revision),false);
});

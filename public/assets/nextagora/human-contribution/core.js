/* NextAgora public reader and offline draft builder. No provider or write API. */
(function (scope) {
  'use strict';
  const repo = 'human-centered-computing/nextagora';
  const lanes = Object.freeze({
    'dark-center': ['Karanlık', 'Dark'],
    'light-center': ['Aydınlık', 'Light'],
    'human-center': ['İnsan', 'Human'],
    'dark-light-human-center': ['Üç Merkez', 'Three Centers Together'],
    'free-center': ['Bağımsız / Serbest', 'Independent / Free'],
  });
  const priorIds = [...Object.keys(lanes), 'report'];
  const sha = /^[a-f0-9]{40}$/;
  const topicId = /^NA-\d{11}$/;
  const roundId = /^rand-(?!0000)\d{4}$/;
  const utf = new TextEncoder();
  const byte = s => utf.encode(s);
  const has = (map, key) => Object.prototype.hasOwnProperty.call(map, key);
  const reject = () => { throw new Error('Invalid or unavailable public discussion revision'); };
  const trimmed = (s, max) => typeof s === 'string' && s.trim() && s.length <= max;
  const pin = s => typeof s === 'string' && sha.test(s);
  const support = '/nextsupport/github';
  const githubReview = 'https://github.com/' + repo + '/compare';
  const githubFork = 'https://github.com/' + repo + '/fork';
  const previousOf = round => 'rand-' + String(Number(round.slice(5)) - 1).padStart(4, '0');
  function parsePrevious(value, topic, round) {
    if (!pin(value?.sourceCommit) || (value.schemaVersion != null && value.schemaVersion !== 1)
        || !Array.isArray(value.sections) || value.sections.length !== 6) reject();
    const seen = new Map();
    const required = topic + '/rands/' + previousOf(round) + '/';
    for (const s of value.sections) {
      if (!s || !priorIds.includes(s.id) || seen.has(s.id) || !trimmed(s.title, 200) || !trimmed(s.text, 40000)
          || typeof s.sourcePath !== 'string' || !s.sourcePath.startsWith(required)
          || !/^[a-zA-Z0-9_./-]+$/.test(s.sourcePath)
          || s.sourcePath.split('/').some(part => !part || part === '.' || part === '..')) reject();
      seen.set(s.id, {id:s.id, title:s.title, text:s.text,
        source:'https://github.com/' + repo + '/blob/' + value.sourceCommit + '/' + s.sourcePath});
    }
    return {sourceCommit:value.sourceCommit, sections:priorIds.map(id=>seen.get(id))};
  }
  async function readJson(url) {
    const result = await fetch(url, {credentials:'omit', referrerPolicy:'no-referrer', redirect:'error', cache:'no-store'});
    if (!result.ok) reject();
    let size=0; const chunks=[]; const reader=result.body?.getReader();
    if (!reader) reject();
    try {
      while (true) {
        const {done,value}=await reader.read(); if(done)break;
        size+=value.length; if(size>6*1024*1024)reject();
        chunks.push(value);
      }
    } catch (err) { await reader.cancel(); throw err; }
    const raw=new Uint8Array(size); let at=0; for(const c of chunks){raw.set(c,at);at+=c.length;}
    return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));
  }
  const head = () => readJson('https://api.github.com/repos/' + repo + '/commits/main');
  function pinnedRaw(hash, path) {
    if (!pin(hash) || !/^[a-zA-Z0-9_./-]+$/.test(path)
        || path.split('/').some(p=>!p||p==='.'||p==='..')) reject();
    return readJson('https://raw.githubusercontent.com/' + repo + '/' + hash + '/' + path);
  }
  async function loadCatalog() {
    const commit = await head();
    if(!pin(commit?.sha) || !pin(commit?.commit?.tree?.sha)) reject();
    const data=await readJson('https://api.github.com/repos/'+repo+'/git/trees/'+commit.commit.tree.sha+'?recursive=1');
    if(data?.truncated !== false || !Array.isArray(data.tree)) reject();
    const paths=new Set(data.tree.filter(x=>x.type==='blob').map(x=>x.path));
    const ids=[...paths].map(p=>p.match(/^(NA-\d{11})\/discussion\.json$/)?.[1]).filter(Boolean).sort();
    if(!ids.length||ids.length>30)reject();
    const topics=await Promise.all(ids.map(async id=>{
      const meta=await pinnedRaw(commit.sha,id+'/discussion.json');
      if(meta?.id!==id||!trimmed(meta.title?.en,500)) reject();
      const prefix=id+'/rands/';
      const rounds=[...paths].filter(p=>p.startsWith(prefix) && /^rand-\d{4}\/README\.md$/.test(p.slice(prefix.length)))
        .map(p=>p.split('/')[2]).filter(r=>roundId.test(r)).sort();
      return {id, title:{en:meta.title.en,tr:trimmed(meta.title.tr,500)?meta.title.tr:meta.title.en},
        status:meta.discussionStatus, round:rounds.at(-1)??null};
    }));
    return {revision:commit.sha, topics, paths};
  }
  async function loadRound(catalog, id) {
    const topic=catalog.topics.find(t=>t.id===id);
    if(!topic || !topic.round) reject();
    const base=topic.id+'/rands/'+topic.round+'/';
    const source='https://github.com/'+repo+'/tree/'+catalog.revision+'/'+base.slice(0,-1);
    const first=topic.round==='rand-0001';
    const manifest=catalog.paths.has(base+'ROUND.json') ? await pinnedRaw(catalog.revision,base+'ROUND.json') : null;
    const open=topic.status==='open' && manifest?.topic===id && manifest?.round===topic.round && manifest?.status==='open';
    if (first) return {topic,open,prior:null,source};
    const prior=catalog.paths.has(base+'previous-round.json')
      ? parsePrevious(await pinnedRaw(catalog.revision,base+'previous-round.json'),id,topic.round) : null;
    return {topic,open:open&&!!prior,prior,source};
  }
  async function stillCurrent(revision) {return (await head()).sha===revision;}

  function imageInfo(b) {
    if (!(b instanceof Uint8Array) || b.length<24 || b.length>5*1024*1024) reject();
    const d=new DataView(b.buffer,b.byteOffset,b.byteLength);
    let w,h,mime;
    if([137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v)&&d.getUint32(8)===13
        && [73,72,68,82].every((v,i)=>b[i+12]===v)){
      w=d.getUint32(16);h=d.getUint32(20);mime='image/png';
    } else if(b[0]===255&&b[1]===216&&b[2]===255){
      mime='image/jpeg';
      for(let pos=2;pos+4<b.length;){
        if(b[pos++]!==255)reject();
        while(b[pos]===255)pos++;
        const marker=b[pos++];
        if(marker===0xD9||marker===0xDA)break;
        if(marker===0xD8||marker===0x01||(marker>=0xD0&&marker<=0xD7))continue;
        if(pos+2>b.length)reject();
        const segment=d.getUint16(pos);
        if(segment<2||pos+segment>b.length)reject();
        if([0xc0,0xc1,0xc2].includes(marker)){
          if(segment<8)reject();
          h=d.getUint16(pos+3);w=d.getUint16(pos+5);break;
        }
        pos+=segment;
      }
    }
    if(!w||!h||w>4096||h>4096||w*h>8000000)reject();
    return {w,h,mime};
  }
  async function sanitizeImage(file) {
    if(!file || file.size>5*1024*1024)reject();
    const raw=new Uint8Array(await file.arrayBuffer());
    const info=imageInfo(raw);
    const bitmap=await createImageBitmap(new Blob([raw],{type:info.mime}));
    try {
      const canvas=document.createElement('canvas');
      const ratio=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));
      canvas.width=Math.max(1,Math.round(bitmap.width*ratio));
      canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
      const ctx=canvas.getContext('2d');
      if(!ctx)reject();
      ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
      const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!png||png.size>8*1024*1024)reject();
      return png;
    } finally {bitmap.close();}
  }
  function contribution({topic, round, lane, title, text, revision, id, language, image, prior}) {
    if(!topicId.test(topic)||!roundId.test(round)||!has(lanes,lane)||!trimmed(title,140)||!trimmed(text,16000)
        ||!pin(revision)||!/^human-draft-[a-f0-9]{16}$/.test(id)||!['tr','en'].includes(language)
        ||(prior!=null&&!pin(prior)))reject();
    const ns=topic+'/rands/'+round+'/'+lane+'/';
    const media=image?ns+id+'.png':null;
    const body='# '+title.trim().replace(/[\r\n]+/g,' ')+'\n\n'+
      '**Role:** human · **Perspective:** '+lanes[lane][0]+' · **Discussion:** '+topic+'/'+round+'\n\n'+
      text.trim()+'\n'+(media?'\n![Submitted illustration]('+id+'.png)\n':'');
    const manifest={schemaVersion:1,contributionRole:'human',status:'review-draft',topic,round,lane,
      selection:'explicit',language,publicRoundRevision:revision,priorRoundRevision:prior??null,
      proposedMarkdown:ns+id+'.md',proposedImage:media};
    return {markdownPath:manifest.proposedMarkdown,media,body,manifest};
  }
  function crc32(bytes) {
    let crc=0xffffffff;
    for(const v of bytes) { crc^=v; for(let b=0;b<8;b++)crc=(crc>>>1)^(-(crc&1)&0xedb88320); }
    return (crc^0xffffffff)>>>0;
  }
  function zip(files) {
    const parts=[], central=[];let position=0,centralSize=0;
    const header=(length)=>{const b=new Uint8Array(length);return [b,new DataView(b.buffer)];};
    for(const [name,bytes] of files) {
      if(!/^[A-Za-z0-9_.\/-]+$/.test(name)||name.split('/').some(p=>!p||p==='.'||p==='..')
        ||!(bytes instanceof Uint8Array)||bytes.length>8*1024*1024) reject();
      const n=byte(name); const crc=crc32(bytes);
      const [local,l]=header(30);l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);
      l.setUint16(12,33,true);l.setUint32(14,crc,true);l.setUint32(18,bytes.length,true);l.setUint32(22,bytes.length,true);l.setUint16(26,n.length,true);
      parts.push(local,n,bytes);
      const [record,c]=header(46);c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);
      c.setUint16(14,33,true);c.setUint32(16,crc,true);c.setUint32(20,bytes.length,true);c.setUint32(24,bytes.length,true);
      c.setUint16(28,n.length,true);c.setUint32(42,position,true);
      central.push(record,n);position+=30+n.length+bytes.length;centralSize+=46+n.length;
    }
    const [end,e]=header(22);e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);
    e.setUint16(10,files.length,true);e.setUint32(12,centralSize,true);e.setUint32(16,position,true);
    return new Blob([...parts,...central,end],{type:'application/zip'});
  }
  const exports={lanes,priorIds,parsePrevious,loadCatalog,loadRound,stillCurrent,imageInfo,sanitizeImage,
    contribution,zip,byte,support,githubReview,githubFork};
  if(typeof module==='object'&&module.exports)module.exports=exports;
  else scope.NextAgoraDraftCore=Object.freeze(exports);
})(globalThis);

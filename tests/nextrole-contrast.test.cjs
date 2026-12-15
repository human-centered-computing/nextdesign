const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const css=readFileSync('platform/src/app/features/nextrole/nextrole-page.component.scss','utf8');
const base=css.match(/\.nextrole-page\s*\{([^}]+)\}/)[1];
function tokens(source){
 return Object.fromEntries([...source.matchAll(/--nr-([\w-]+):\s*(#[\da-f]{3,6})/gi)].map(m=>[m[1],m[2]]));
}
function color(value){
 const hex=value.slice(1);
 const raw=hex.length===3?[...hex].map(v=>v+v):hex.match(/../g);
 return raw.map(v=>{const n=parseInt(v,16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;});
}
function light(hex){const s=color(hex);return .2126*s[0]+.7152*s[1]+.0722*s[2];}
function contrast(a,b){const values=[light(a),light(b)].sort((a,b)=>b-a);return (values[0]+.05)/(values[1]+.05);}
const textPairs=[['text','surface'],['text','inset'],['muted','surface'],['muted','inset'],['muted','denied-bg'],['selected-ink','selected'],['action-ink','action'],['positive','positive-bg'],['limited','limited-bg'],['denied','denied-bg'],['danger','danger-bg'],['info','info-bg'],['danger','surface'],['group','inset'],['info','inset'],['client','inset'],['system','inset'],['hero-text','hero-a'],['hero-text','hero-b'],['hero-muted','hero-a'],['hero-muted','hero-b']];
const borderPairs=[['edge','surface'],['edge','inset'],['focus','surface'],['focus','inset'],['focus','selected']];
for(const mode of ['light','dark','twilight']){
 const optional=mode==='light'?'':css.split('[data-nd-mode="'+mode+'"]')[1].match(/\.nextrole-page\s*\{([^}]+)\}/)[1];
 const t={...tokens(base),...tokens(optional)};
 test('NextRole '+mode+' keeps labels readable and controls discernible',()=>{
  for(const [a,b] of textPairs){const r=contrast(t[a],t[b]);assert.ok(r>=4.5,mode+' '+a+' on '+b+' '+r.toFixed(2));}
  for(const [a,b] of borderPairs){const r=contrast(t[a],t[b]);assert.ok(r>=3,mode+' '+a+' on '+b+' '+r.toFixed(2));}
 });
}
test('the no-access card is not dimmed and selection has a separate indicator',()=>{
 assert.match(css,/\[data-access="NO_ACCESS"\]\s*\{\s*border-style:dashed/);
 assert.match(css,/\[aria-pressed="true"\].*border-inline-start/);
 assert.doesNotMatch(css,/opacity\s*:(?!\s*1[\s;}])/g);
 assert.match(css,/:focus-visible/);
});

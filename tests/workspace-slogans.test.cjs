const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');

const read = path => readFileSync(path, 'utf8');
const catalog = read('src/app/pages/workspace-parts/workspace-parts.data.ts');
const source = read('src/app/nextdesign/layout/workspace-slogans.ts');
const native = read('public/assets/nextdesign/native-workspace-header.js');
const slogans = [...source.matchAll(/^  '?([\w-]+)'?: \['([^']+)', '([^']+)'\],$/gm)];
const catalogIDs = [...catalog.matchAll(/^  \["([^"]+)",/gm)].map(match => match[1]);

test('every module has its own slogan in Turkish and English', () => {
  assert.ok(catalogIDs.length >= 66);
  assert.deepEqual(slogans.map(match => match[1]).sort(), [...catalogIDs].sort());
  assert.equal(new Set(slogans.map(match => match[2])).size, catalogIDs.length);
  for (const [, id, tr, en] of slogans) {
    const connectors = new Set(['ve','veya','yahut','ile','ama','fakat','ancak','lakin','çünkü','ki','de','da','hem','ne']);
    for (const [index, word] of tr.split(' ').entries()) {
      const lower = word.toLocaleLowerCase('tr').replace(/[,.:;!?]$/, '');
      if (index && connectors.has(lower)) assert.match(word, /^\p{Ll}/u, id);
      else assert.match(word, /^\p{Lu}/u, id);
    }
    assert.ok(en.length > 0);
    if (['nextdeveloper', 'nextcontribution', 'nextledger'].includes(id)) {
      assert.ok(native.includes("tr:['" + tr + "']"), id);
      assert.ok(native.includes("en:['" + en + "']"), id);
    }
  }
  assert.equal(slogans.find(match => match[1] === 'nextdesign')[2], 'Kişiselleştirilebilir Tasarım');
  assert.equal(slogans.find(match => match[1] === 'nextperson')[2], 'Profilin ve Tercihlerin Senin Elinde');
});

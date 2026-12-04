import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
const sass = require('sass');
const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'public/assets/nextdesign');
mkdirSync(output, {recursive:true});
for (const [entry, target] of [['native','native-shell.css'],['forgejo','forgejo.css']]) {
  const result = sass.compile(join(root, `packages/theme/${entry}.scss`), {style:'compressed', logger:sass.Logger.silent});
  writeFileSync(join(output,target),result.css+'\n');
}

const menuHints = {};
for (const lang of ['tr','en','de','ar']) {
  const dictionary = JSON.parse(readFileSync(join(root, `public/assets/i18n/${lang}.json`), 'utf8'));
  menuHints[lang] = Object.fromEntries(Object.entries(dictionary).filter(([key]) => key.startsWith('nav.hint.')).map(([key,value]) => [key.slice(9), value]));
}
writeFileSync(join(output, 'menu-hints.json'), JSON.stringify(menuHints) + '\n');

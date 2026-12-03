import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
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

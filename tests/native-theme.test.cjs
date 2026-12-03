const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const source = readFileSync('public/assets/nextdesign/native-theme.js', 'utf8');

async function render(fetch) {
  const elements = [];
  const document = { createElement: tag => ({ tag }), head: { appendChild: element => elements.push(element) } };
  vm.runInNewContext(source, { document, fetch });
  await new Promise(resolve => setImmediate(resolve));
  return elements;
}

test('native screens retain their bundled theme when the portal is unavailable', async () => {
  const elements = await render(() => Promise.reject(new Error('offline')));
  assert.equal(elements[0].href, 'assets/nextdesign/theme-tokens.css');
  assert.match(elements[1].textContent, /--nl-primary:var\(--nd-primary\)/);
});

test('remote manifests cannot add unrelated properties, external URLs or style markup', async () => {
  const elements = await render(async () => ({ ok: true, json: async () => ({ provider: 'nextdesign', cssVariables: {
    '--nd-primary': '#123456', '--other-property': 'red', '--nd-url': 'url(https://invalid.example)', '--nd-injection': 'red;}body{display:none}'
  } }) }));
  assert.equal(elements[2].textContent, ':root {--nd-primary:#123456}');
});

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const routes = read('src/app/app.routes.ts');
const hub = read('src/app/pages/nextsupport/nextsupport.page.html');
const component = read('src/app/pages/nextsupport/github-help.page.ts');
const view = read('src/app/pages/nextsupport/github-help.page.html');

test('a single NextSupport help route is protected by the app shell and matches before module IDs', () => {
  const primary = routes.indexOf("path: 'nextsupport/github'");
  assert.equal((routes.match(/path: 'nextsupport\/github'/g) ?? []).length, 1);
  const parent = routes.indexOf('component: ShellComponent, canActivate: [authGuard]');
  assert.ok(parent >= 0 && primary > parent);
  assert.ok(primary < routes.indexOf("path: 'nextsupport/:moduleId'"));
  assert.equal((hub.match(/routerLink="\/nextsupport\/github"/g) ?? []).length, 1);
});

test('the guide uses fixed official links and never collects credentials or posts data', () => {
  const ext = [...view.matchAll(/href="(https:\/\/[^"]+)"/g)].map((match) => new URL(match[1]));
  assert.equal(ext.length, 4);
  assert.ok(ext.every((url) => ['github.com', 'docs.github.com'].includes(url.hostname)
    && !url.search && !url.hash && !url.username && !url.password));
  assert.deepEqual(ext.filter((url) => url.hostname === 'github.com').map((url) => url.pathname), ['/login', '/signup']);
  assert.equal((view.match(/rel="noopener noreferrer"/g) ?? []).length, ext.length);
  assert.doesNotMatch(view, /<(?:form|input|iframe|script|textarea)\b/i);
  assert.doesNotMatch(view, /\[href\]|\(submit\)|\(ngSubmit\)/);
  assert.doesNotMatch(component, /HttpClient|fetch\(|localStorage|sessionStorage|document\.cookie/);
});

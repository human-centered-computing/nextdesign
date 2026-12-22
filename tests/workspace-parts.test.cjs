const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const test = require('node:test');
const { runInNewContext } = require('node:vm');
const ts = require('typescript');

const source = path => readFileSync(path, 'utf8');
function load(path, dependencies = {}) {
  const module = { exports: {} };
  const code = ts.transpileModule(source(path), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  runInNewContext(code, { exports: module.exports, require(name) {
    assert.ok(Object.hasOwn(dependencies, name), name);
    return dependencies[name];
  } });
  return module.exports;
}
const root = 'src/app/pages/workspace-parts/';
const data = load(root + 'workspace-parts.data.ts');
const { WORKSPACE_PART_MODULES: modules, workspacePartPath, workspacePartContext, workspacePartModule, workspacePartOverview }
  = load(root + 'workspace-parts.ts', { './workspace-parts.data': data });

test('covers each R18 view plus the separate NextHealthy design', () => {
  const expected = readdirSync('src/app/pages/module-designs/views').filter(x => x.endsWith('.design.ts'))
    .map(x => x.replace('.design.ts', '')).concat('nexthealthy').sort();
  assert.deepEqual(Array.from(modules, ({ id }) => id), expected);
  assert.equal(modules.length, 67);
  const urls = new Set();
  for (const module of modules) {
    assert.equal(module.parts.length, 3, module.id);
    assert.equal(workspacePartContext(workspacePartOverview(module.id)), module);
    for (const part of module.parts) {
      assert.match(part.id, /^[a-z0-9-]+$/);
      assert.ok(part.tr.trim() && part.en.trim());
      const url = workspacePartPath(module.id, part.id);
      assert.equal(workspacePartContext(url + '?tab=details#heading'), module);
      assert.ok(!urls.has(url), url);
      urls.add(url);
    }
  }
  assert.equal(urls.size, 201);
});

test('rejects unknown IDs and routes and preserves distinct Teach and Healthy parts', () => {
  assert.equal(workspacePartContext('/nextteach/bilesen/not-a-part'), undefined);
  assert.equal(workspacePartContext('/nothing/bilesen/part-01'), undefined);
  assert.equal(workspacePartContext('/nextteach/bilesen/backup/anything'), undefined);
  assert.equal(workspacePartContext('/nextteach/'), undefined);
  assert.deepEqual(Array.from(workspacePartModule('nextteach').parts, p => p.id), ['learners', 'learning', 'backup']);
  assert.deepEqual(Array.from(workspacePartModule('nexthealthy').parts, p => p.id), ['vault', 'backup', 'assistant']);
});

test('keeps new URLs inside existing localhost and design permission guards', () => {
  const route = source('src/app/app.routes.ts');
  const section = route.slice(route.indexOf('const localWorkspacePartRoutes'), route.indexOf('const applicationRoutes'));
  assert.match(route, /window\.location\.hostname === 'nextlife\.localhost' && !moduleId/);
  assert.match(section, /!localDeveloperWorkspace \? \[\]/);
  assert.equal((section.match(/canActivate:\s*\[moduleDesignGuard\]/g) ?? []).length, 2);
  assert.equal((section.match(/canMatch: /g) ?? []).length, 2);
  assert.match(section, /:moduleDesignId\/bilesen\/:workspacePartId/);
  assert.match(route, /redirectTo: '\/:moduleDesignId\/bilesen\/:workspacePartId'/);
  const shell = source('src/app/nextdesign/layout/shell.component.ts');
  assert.match(shell, /workspacePartLinks = computed\(\(\) => \{\s*if \(!this\.canOpenModuleDesigns\(\)/);
  const page = source(root + 'workspace-part.page.ts');
  assert.match(page, /@if \(access\.allowed\(\)\)/);
  assert.doesNotMatch(page, /HttpClient|fetch\(|sessionStorage|localStorage|console\.log/);
});

test('sidebar opens the owning workspace while preserving actual application routes', () => {
  const moduleApi = load(root + 'workspace-parts.ts', { './workspace-parts.data': data });
  const purposes = modules.filter(m => m.id !== 'nexthealthy').map(m => ({ ...m, family: 'workspace' }));
  const menu = load('src/app/nextdesign/layout/superadmin-module-menu.ts', {
    '../../pages/nextsupport/module-purposes': { MODULE_PURPOSES: purposes },
    '../../pages/workspace-parts/workspace-parts': moduleApi,
  });
  const items = menu.superadminModuleMenu(true, () => true, id => id === 'nextrole' ? '/nextrole' : undefined)
    .flatMap(group => group.items);
  assert.equal(items.length, 67);
  assert.equal(items.find(item => item.id === 'nextrole').route, '/nextrole');
  assert.equal(items.find(item => item.id === 'nextteach').route, '/nextteach/bilesenler');
  assert.equal(items.find(item => item.id === 'nexthealthy').route, '/nexthealthy/bilesenler');
  assert.ok(items.every(item => !item.route.includes('/modul-tasarimlari')));
});

test('all module workspaces have distinct bilingual purpose and general use', () => {
  const folder = 'src/app/nextdesign/layout/';
  const moduleApi = load(root + 'workspace-parts.ts', { './workspace-parts.data': data });
  const { workspaceUsageGuide } = load(folder + 'workspace-usage-guide.ts', {
    '../../pages/workspace-parts/workspace-parts': moduleApi,
    './module-design-copy': load(folder + 'module-design-copy.ts'),
    './r18-module-workspace': load(folder + 'r18-module-workspace.ts'),
  });
  const turkishPurposes = new Set();
  for (const m of modules) {
    for (const language of ['tr', 'en']) {
      const guide = workspaceUsageGuide(m.id, language, true);
      assert.ok(guide?.purpose && guide?.boundary && guide?.check, m.id);
      assert.equal(guide.uses.length, 3);
      assert.ok(guide.draft);
      if (language === 'tr') turkishPurposes.add(guide.purpose);
    }
  }
  assert.equal(turkishPurposes.size, 67);
  assert.equal(workspaceUsageGuide('unknown', 'tr', true), undefined);
});

test('uses one title-row view control and only same-module links in the home submenu', () => {
  const html = source('src/app/nextdesign/layout/shell.component.html');
  const start = html.indexOf('<header #workspaceHeader class="nd-work-area-header"');
  const header = html.slice(start, html.indexOf('</header>', start));
  const [identity, submenu] = header.split('<div class="nd-work-area-tools"');
  assert.match(identity, /<bdi>NextLife<\/bdi>/);
  assert.match(identity, /nd-work-area-slogan[^>]+>\{\{ slogan.title \}\}/);
  assert.equal((identity.match(/<nd-workspace-detail-toggle/g) ?? []).length, 1);
  assert.doesNotMatch(submenu, /nd-workspace-detail-toggle|moduleDesignRoute|routerLink="\/nextdesign"/);
  assert.equal((submenu.match(/routerLink="\/home" fragment="workspace-/g) ?? []).length, 3);
});

test('the local NextTeach root falls back to the guarded module page, not a 404', () => {
  const route = source('src/app/app.routes.ts');
  const fallback = "path: 'nextteach', pathMatch: 'full' as const, redirectTo: '/nextteach/bilesenler'";
  assert.ok(route.indexOf(fallback) > route.indexOf('...applicationRoutes, ...designRoute,'));
  assert.match(route, /localDeveloperWorkspace \? \[\{ path: 'nextteach'/);
});

test('menu pins start off and persist per module without touching another module', () => {
  const {isModuleMenuPinned,saveModuleMenuPin} = load('src/app/nextdesign/services/workspace-menu-pin.ts');
  const entries = new Map();
  const storage = {getItem:k=>entries.get(k),setItem:(k,v)=>entries.set(k,v),removeItem:k=>entries.delete(k)};
  assert.equal(isModuleMenuPinned(storage,'nextdesign'),false);
  saveModuleMenuPin(storage,'nextdesign',true);
  assert.equal(isModuleMenuPinned(storage,'nextdesign'),true);
  assert.equal(isModuleMenuPinned(storage,'nextteach'),false);
  saveModuleMenuPin(storage,'nextteach',true);
  saveModuleMenuPin(storage,'nextdesign',false);
  assert.equal(isModuleMenuPinned(storage,'nextdesign'),false);
  assert.equal(isModuleMenuPinned(storage,'nextteach'),true);
});

test('module usage guides are rendered centrally by NextSupport, not by the workspace shell', () => {
  const work = source('src/app/nextdesign/layout/shell.component.html');
  const support = source('src/app/pages/nextsupport/nextsupport.page.html');
  const logic = source('src/app/pages/nextsupport/nextsupport.page.ts');
  assert.doesNotMatch(work, /inlineUsageGuide|nd-module-guide|nd-workspace-extra-detail/);
  assert.match(work, /documentationUrl\(\)/);
  assert.match(support, /usageGuide\(\); as guide/);
  for (const field of ['pattern', 'purpose', 'uses', 'boundary', 'check']) assert.ok(support.includes('guide.' + field));
  assert.match(logic, /workspaceUsageGuide\(mod\.id/);
  assert.match(logic, /WORKSPACE_PART_MODULES\.filter/);
});

test('NextLife is the first sidebar destination, without duplicate catalog entries', () => {
  const shell = source('src/app/nextdesign/layout/shell.component.html');
  const nav = shell.slice(shell.indexOf('<nav class="nd-sidebar__nav"'),shell.indexOf('</nav>',shell.indexOf('<nav class="nd-sidebar__nav"')));
  assert.match(nav.slice(nav.indexOf('<a'),nav.indexOf('</a>')), /routerLink="\/home"[\s\S]*aria-label="NextLife"/);
  assert.match(nav, /superadminSidebarGroups\(\)/);
  assert.match(nav, /localAdminSidebarGroups\(\)/);
  assert.match(source('src/app/nextdesign/layout/shell.component.ts'), /items:group\.items\.filter\(item => item\.id !== 'nextlife'\)/);
});

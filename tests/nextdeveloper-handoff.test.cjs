const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');

const read = p => fs.readFileSync('native/nextdeveloper/public/' + p, 'utf8');
const helpers = read('local-handoff.js');
const app = read('app.js').replace(/^import[^\n]+\n/, '').replace(/\ninit\(\);\s*$/, '');
const html = read('index.html');
const commit = 'a'.repeat(40);
const receipt = {
  storageBackend: 'LOCAL_NEXTCODE', githubSyncPending: true, pushedCommitSha: commit,
  comparePrUrl: '', pullRequestUrl: '', nextCodeHandoff: {
    schema: 'nextdeveloper-nextcode-handoff-v1', status: 'AWAITING_GITHUB_APPROVAL',
    repositoryRef: 'human-centered-computing/nextcode', workspacePath: 'SyntheticProject',
    finalCommitSha: commit, localBranch: 'nd/synthetic', materialDigest: 'b'.repeat(64)
  }
};

function setup(t, taskState, delivery, repositoryRef = 'human-centered-computing/nextcode') {
  const dom = new JSDOM(html, { url: 'https://nextlife.example/nextdeveloper/', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const w = dom.window;
  w.fixture = { task: { state: taskState, revisions: [], checkEvidence: [], auditTrail: [], spec: { taskId: 'synthetic', repositoryRef } } };
  w.deliveryFixture = delivery;
  w.locale = JSON.parse(read('assets/i18n/en.json'));
  w.eval(helpers.replaceAll('export function','function') + '\n' + app + `
    state.selectedDetail = window.fixture;
    state.selectedTaskId = 'synthetic';
    state.delivery = window.deliveryFixture;
    state.dict = window.locale;
    state.pilotActor = {id:'authorized-synthetic',token:'synthetic-test-credential'};
    loadTasks = async () => {};
    loadTaskDetail = async () => {};
    renderTaskDetail();
  `);
  return w;
}

test('NextCode never sends an old server to the generic publish route', t => {
  const w = setup(t, 'HUMAN_APPROVED', { managed: true });
  assert.equal(w.document.querySelector('#delivery-publish'), null);
  assert.equal(w.document.querySelector('#delivery-save-nextcode'), null);
  assert.equal(w.document.querySelector('#task-detail a[href="/nextcode/"]').textContent, 'Open institution NextCode');
  assert.match(w.document.querySelector('#task-detail').textContent, /save is unavailable/);
});

test('NextCode button is disabled until the existing human approval gate', t => {
  const w = setup(t, 'SCOPED', { managed: true, nextCodeLocalSave: true, canSaveNextCode: true });
  assert.equal(w.document.querySelector('#delivery-save-nextcode').disabled, true);
});

test('Authorized product button invokes only authenticated local save and renders verified local receipt', async t => {
  const w = setup(t, 'HUMAN_APPROVED', { managed: true, nextCodeLocalSave: true, canSaveNextCode: true, publication_json: JSON.stringify(receipt) });
  const calls = [];
  w.fetch = async (url, options) => {
    calls.push([url, options]);
    return { ok: true, text: async () => JSON.stringify(receipt) };
  };
  const btn = w.document.querySelector('#delivery-save-nextcode');
  assert.equal(btn.disabled, false);
  await btn.onclick();
  assert.equal(calls.length, 1);
  assert.match(calls[0][0], /\/api\/v1\/tasks\/synthetic\/delivery\/save-nextcode$/);
  assert.equal(calls[0][1].method, 'POST');
  assert.equal(calls[0][1].headers['X-ND-Actor-Token'], 'synthetic-test-credential');
  assert.match(w.document.querySelector('#task-detail [role="status"]').textContent, /GitHub was not published/);
  assert.match(w.document.querySelector('#task-detail [role="status"]').textContent, new RegExp(commit));
});

test('A GitHub-shaped receipt is never presented as a local save', t => {
  const w = setup(t, 'HUMAN_APPROVED', { managed: true, nextCodeLocalSave: true, canSaveNextCode: true,
    publication_json: { ...receipt, pullRequestUrl: 'https://github.com/example/example/pull/3' } });
  assert.equal(w.document.querySelector('#task-detail [role="status"]'), null);
});

test('View-only and old servers may show proof but never an actionable save button', t => {
  for (const actorCapability of [{}, { canSaveNextCode: false }]) {
    const w = setup(t, 'HUMAN_APPROVED', { managed: true, nextCodeLocalSave: true,
      ...actorCapability, publication_json: JSON.stringify(receipt) });
    assert.equal(w.document.querySelector('#delivery-save-nextcode'), null);
    assert.match(w.document.querySelector('#task-detail [role="status"]').textContent, /GitHub was not published/);
  }
});

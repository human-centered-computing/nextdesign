const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../native/nextledger/public/app.js'), 'utf8');
assert.match(source, /\nbootstrap\(\);\s*$/);
const model = (overrides = {}) => ({
  mode: 'LOCAL_SYNTHETIC_PILOT', chain_id: 'local-test',
  independent_institutions: false, proof_verified: false, required_votes: 3,
  nodes: Array.from({ length: 4 }, (_, index) => ({ index, available: index < 3 })),
  ledger: { receipt_count: 0, applications: [] }, ...overrides,
});
function response(value, type = 'application/json; charset=utf-8', ok = true) {
  return { ok, headers: { get: () => type }, json: async () => value };
}
function load(fetch) {
  const elements = new Map();
  const document = { getElementById(id) {
    if (!elements.has(id)) {
      elements.set(id, { innerHTML: '', textContent: '', className: '',
        replaceChildren() { this.innerHTML = ''; },
        classList: { add() {}, remove() {}, toggle() {} },
      });
    }
    return elements.get(id);
  } };
  const window = { location: { pathname: '/nextledger/' } };
  const sessionStorage = { getItem: () => null };
  const context = vm.createContext({ document, window, sessionStorage, localStorage: sessionStorage, fetch });
  vm.runInContext(source.replace(/\nbootstrap\(\);\s*$/, ''), context);
  return { ...vm.runInContext('({decodeNetwork, refreshNetwork, pollNetwork, state})', context), get: document.getElementById };
}
test('accepts all four real peer slots and zero known receipts', () => {
  const { decodeNetwork } = load();
  assert.equal(decodeNetwork(model()).ledger.receipt_count, 0);
});
test('refuses duplicate peer observations, invalid counts and independent production claims', () => {
  const { decodeNetwork } = load();
  for (const invalid of [
    { nodes: Array.from({ length: 4 }, () => ({ index: 0, available: true })) },
    { required_votes: '3' }, { required_votes: 2 }, { independent_institutions: true }, { proof_verified: true },
  ]) assert.throws(() => decodeNetwork(model(invalid)), /Invalid/);
  assert.equal(decodeNetwork(model({ ledger: { applications: [], receipt_count: '0' } })).ledger, null);
});
test('distinguishes unavailable ledger summary from zero and does not claim consensus merely for reachable peers', async () => {
  const ui = load(async () => response(model({ ledger: null })));
  await ui.refreshNetwork();
  assert.match(ui.get('summary-strip').innerHTML, /—/);
  assert.equal(ui.get('quorum-pill').className, 'nct-pill pending');
  assert.equal(ui.get('quorum-pill').textContent, '3/4 · 3/4 Quorum');
});
test('rejects gateway HTML without parsing or silently retaining a previously healthy panel', async () => {
  let current = response(model());
  const ui = load(async () => current);
  await ui.refreshNetwork();
  assert.ok(ui.get('validators-grid').innerHTML);
  current = { ...response(null, 'text/html'), json: () => assert.fail('must not parse HTML') };
  await ui.refreshNetwork();
  assert.equal(ui.state.network, null);
  assert.equal(ui.get('validators-grid').innerHTML, '');
  assert.equal(ui.get('quorum-pill').textContent, '—');
});
test('a slow preceding response cannot overwrite a newer status', async () => {
  let release, calls = 0;
  const ui = load(async () => ++calls === 1
    ? new Promise((resolve) => { release = resolve; })
    : response(model({ ledger: { receipt_count: 2, applications: [] } })));
  const pending = ui.refreshNetwork();
  await ui.refreshNetwork();
  release(response(model()));
  await pending;
  assert.equal(ui.state.network.ledger.receipt_count, 2);
});

test('poll timer waits for slow in-flight success or failure without starving updates', async () => {
  let resolve, calls = 0;
  const ui = load(async () => {
    calls += 1;
    return new Promise((done) => { resolve = done; });
  });
  const slow = ui.pollNetwork();
  for (let i = 0; i < 8; i++) assert.equal(ui.pollNetwork(), undefined);
  assert.equal(calls, 1);
  resolve(response(model()));
  await slow;
  assert.equal(ui.state.network.ledger.receipt_count, 0);
  const failure = ui.pollNetwork();
  assert.equal(ui.pollNetwork(), undefined);
  assert.equal(calls, 2);
  resolve(response(null, 'text/html', false));
  await failure;
  assert.equal(ui.state.network, null);
  const recovered = ui.pollNetwork();
  resolve(response(model()));
  await recovered;
  assert.equal(ui.state.network.ledger.receipt_count, 0);
});

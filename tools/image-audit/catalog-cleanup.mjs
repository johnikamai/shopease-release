import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';

// Administrative, local-first maintenance. No credentials, orders, prices or
// stock are written. A private journal is persisted BEFORE the first mutation.
const args = process.argv.slice(2);
const value = key => args.includes(key) ? args[args.indexOf(key) + 1] : undefined;
const api = (process.env.API_URL || 'http://localhost:8080/api').replace(/\/$/, '');
const mode = args.includes('--rollback') ? 'rollback' : args.includes('--apply') ? 'apply' : 'dry-run';
const journalPath = value('--journal');
const token = process.env.ADMIN_TOKEN || (process.env.IMAGE_AUDIT_TOKEN_FILE ? JSON.parse(fs.readFileSync(process.env.IMAGE_AUDIT_TOKEN_FILE, 'utf8')).token : '');
assert(token, 'Set ADMIN_TOKEN or IMAGE_AUDIT_TOKEN_FILE (never put a token in command arguments).');
assert(mode === 'dry-run' || journalPath, 'Writes require --journal <private path>.');
const audit = JSON.parse(fs.readFileSync(value('--plan') || new URL('./catalog-review.json', import.meta.url), 'utf8'));
const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
async function request(route, method = 'GET', body) {
  const r = await fetch(api + route, { method, headers, ...(body === undefined ? {} : { body: JSON.stringify(body) }), signal: AbortSignal.timeout(30000) });
  assert(r.ok, `${method} ${route}: HTTP ${r.status}`);
  assert.equal(r.headers.get('x-shopease-backend'), 'product-service', 'Expected the Gateway route to Product Service.');
  return r.json();
}
const state = p => ({ imageUrl: p.imageUrl ?? null, storefrontHidden: Boolean(p.storefrontHidden) });
const matches = (a, b) => a.imageUrl === b.imageUrl && a.storefrontHidden === b.storefrontHidden;
const identity = p => JSON.stringify([p.id, p.name, p.category, p.brand]);
const catalog = await request('/admin/catalog/products');
const byId = new Map(catalog.map(p => [p.id, p]));
let journal;
if (mode === 'rollback') {
  journal = JSON.parse(fs.readFileSync(journalPath, 'utf8'));
  assert.equal(journal.api, api, 'Journal belongs to another API.');
} else if (journalPath && fs.existsSync(journalPath)) {
  throw new Error('Journal already exists. Keep the original immutable journal; choose a new path for a new operation.');
} else {
  journal = { createdAt: new Date().toISOString(), api, operation: audit.operation || '2026-10-29-image-review', originalCount: catalog.length, status: 'planned', products: audit.products.map(row => {
    const current = byId.get(row.id);
    assert(current && identity(current) === identity(row), `Product ${row.id} identity changed; re-audit before applying.`);
    assert(matches(state(current), state(row)), `Product ${row.id} image/visibility changed; re-audit before applying.`);
    if (current.storefrontHidden && !row.hidden) {
      assert(row.photo && row.identityVerified === true && row.commercialUse === true && row.attributionVerified === true
        && /^https:\/\//.test(row.source || '') && /^https:\/\//.test(row.licenseUrl || ''),
      `Restoration ${row.id} requires a matching photo, verified identity, commercial-use permission, source and attribution.`);
    }
    return { id: row.id, name: row.name, category: row.category, brand: row.brand, before: state(current), after: { imageUrl: row.photo, storefrontHidden: row.hidden } };
  }) };
}
for (const row of journal.products) {
  const current = byId.get(row.id);
  assert(current && identity(current) === identity(row), `Identity mismatch for ${row.id}.`);
  if (mode === 'rollback') {
    // Also accepts a partially applied operation: each field must be either the
    // recorded before or after value. Never overwrite an independent later edit.
    const s = state(current);
    assert([row.before.imageUrl, row.after.imageUrl].includes(s.imageUrl) && [row.before.storefrontHidden, row.after.storefrontHidden].includes(s.storefrontHidden), `Later edit detected for ${row.id}; rollback stopped.`);
  }
}
console.log(`${mode}: ${journal.products.length} audited rows; ${audit.approved} approved photos; ${audit.hidden} hidden. All identities/preconditions checked.`);
if (mode !== 'dry-run') {
  fs.mkdirSync(path.dirname(journalPath), { recursive: true });
  const persist = status => { journal.status = status; fs.writeFileSync(journalPath, JSON.stringify(journal, null, 2) + '\n', { mode: 0o600 }); };
  persist(mode + '-started');
  const target = row => mode === 'apply' ? row.after : row.before;
  // Hide rejected entries before removing any image. Rollback restores images
  // before visibility, so no newly visible row briefly lacks its original photo.
  if (mode === 'apply') {
    for (const row of journal.products.filter(r => r.after.storefrontHidden && !r.before.storefrontHidden)) await request(`/admin/catalog/products/${row.id}/visibility`, 'PUT', { hidden: true });
    persist('hidden');
  }
  const images = Object.fromEntries(journal.products.filter(row => byId.get(row.id).imageUrl !== target(row).imageUrl).map(row => [row.id, target(row).imageUrl]));
  if (Object.keys(images).length) {
    const result = await request('/admin/catalog/images', 'POST', images);
    assert.equal(result.unmatched, 0, 'Image update did not match every audited product.');
    console.log(`Image records updated: ${result.updated}; unchanged: ${result.unchanged}.`);
  }
  persist('images-updated');
  // A restored product becomes visible only after its reviewed image update
  // succeeds. Previously the tool supported hiding but never applied restores.
  if (mode === 'apply') for (const row of journal.products.filter(r => r.before.storefrontHidden && !r.after.storefrontHidden)) {
    await request(`/admin/catalog/products/${row.id}/visibility`, 'PUT', { hidden: false });
  }
  if (mode === 'rollback') for (const row of journal.products) await request(`/admin/catalog/products/${row.id}/visibility`, 'PUT', { hidden: row.before.storefrontHidden });
  const after = await request('/admin/catalog/products');
  assert.equal(after.length, journal.originalCount, 'Product records were added/deleted during maintenance.');
  const afterById = new Map(after.map(p => [p.id, p]));
  for (const row of journal.products) assert(matches(state(afterById.get(row.id)), target(row)), `Final state differs for ${row.id}.`);
  // Check all non-image/non-visibility fields, including price and inventory,
  // on ALL products, including the 95 previously hidden fixtures.
  for (const before of catalog) {
    const current = afterById.get(before.id);
    for (const key of Object.keys(before).filter(k => !['imageUrl', 'storefrontHidden', 'version'].includes(k))) assert.deepEqual(current[key], before[key], `Unrelated field changed: ${before.id}.${key}`);
  }
  persist(mode + '-verified');
  console.log(`PASS ${after.length} product records preserved; all non-image fields unchanged; ${after.filter(p => !p.storefrontHidden).length} visible.`);
}

import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

// Targeted corrections only. Prices, stock and customer/order data are never sent.
const args = process.argv.slice(2);
const option = key => args[args.indexOf(key) + 1];
const rollback = args.includes('--rollback');
const write = rollback || args.includes('--apply');
const api = (process.env.API_URL || 'http://localhost:8080/api').replace(/\/$/, '');
const token = process.env.ADMIN_TOKEN || JSON.parse(fs.readFileSync(process.env.IMAGE_AUDIT_TOKEN_FILE, 'utf8')).token;
const journalPath = args.includes('--journal') && option('--journal');
assert(!write || journalPath, 'Writes require a new private journal (or the original journal for rollback).');
const plan = rollback ? JSON.parse(fs.readFileSync(journalPath, 'utf8')) : JSON.parse(fs.readFileSync(option('--plan'), 'utf8'));
if (rollback) assert.equal(plan.api, api, 'Journal API differs.');
if (write && !rollback) assert(!fs.existsSync(journalPath), 'Keep existing journals; choose a new path.');
async function request(route, method = 'GET', body) {
  const r = await fetch(api + route, { method, headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(30000) });
  assert.equal(r.headers.get('x-shopease-backend'), 'product-service');
  assert(r.ok, `${method} ${route}: HTTP ${r.status}`);
  return r.json();
}
const before = await request('/admin/catalog/products');
const byId = new Map(before.map(p => [p.id, p]));
assert.equal(new Set(plan.products.map(p => p.id)).size, plan.products.length, 'Duplicate product IDs.');
for (const row of plan.products) {
  const current = byId.get(row.id);
  assert(current && current.name === row.name && current.brand === row.brand && current.category === row.category, `Identity changed: ${row.id}`);
  assert.match(row.source, /^https:\/\//);
  assert(row.specifications && row.specifications.length <= 2000);
  if (rollback) assert([row.beforeSpecifications, row.specifications].includes(current.specifications), `Later specification edit: ${row.id}`);
  else assert.equal(current.specifications, row.beforeSpecifications, `Later specification edit: ${row.id}`);
  if (Object.hasOwn(row, 'description')) {
    assert(row.description && row.description.length <= 255 && typeof row.beforeDescription === 'string', 'Description corrections require a reversible original string.');
    if (rollback) assert([row.beforeDescription, row.description].includes(current.description), `Later description edit: ${row.id}`);
    else assert.equal(current.description, row.beforeDescription, `Later description edit: ${row.id}`);
  }
}
console.log(`${write ? rollback ? 'rollback' : 'apply' : 'dry-run'}: ${plan.products.length} verified factual-metadata corrections; all preconditions checked.`);
if (write) {
  const journal = rollback ? plan : { ...plan, api, createdAt: new Date().toISOString() };
  const persist = status => { journal.status = status; fs.mkdirSync(path.dirname(journalPath), { recursive: true }); fs.writeFileSync(journalPath, JSON.stringify(journal, null, 2) + '\n', { mode: 0o600 }); };
  persist(rollback ? 'rollback-started' : 'apply-started');
  for (const row of plan.products) {
    const current = byId.get(row.id);
    // Accept a journal interrupted between rows: untouched originals need no write.
    if (rollback && current.specifications === row.beforeSpecifications && (!Object.hasOwn(row, 'description') || current.description === row.beforeDescription)) continue;
    await request(`/admin/catalog/products/${row.id}/specifications`, 'PUT', {
      expectedVersion: current.version, expectedName: row.name, expectedSpecifications: current.specifications,
      specifications: rollback ? row.beforeSpecifications : row.specifications, source: row.source,
      ...(Object.hasOwn(row, 'description') ? { expectedDescription: current.description, description: rollback ? row.beforeDescription : row.description } : {}),
    });
    journal.completedIds = [...new Set([...(journal.completedIds || []), row.id])];
    persist(rollback ? 'rollback-in-progress' : 'apply-in-progress');
  }
  const after = await request('/admin/catalog/products');
  assert.equal(after.length, before.length);
  const afterById = new Map(after.map(p => [p.id, p]));
  for (const old of before) {
    const current = afterById.get(old.id), correction = plan.products.find(p => p.id === old.id);
    for (const key of Object.keys(old).filter(k => k !== 'version')) {
      const expected = key === 'specifications' && correction ? rollback ? correction.beforeSpecifications : correction.specifications
        : key === 'description' && correction && Object.hasOwn(correction, 'description') ? rollback ? correction.beforeDescription : correction.description : old[key];
      assert.deepEqual(current[key], expected, `Unexpected change: ${old.id}.${key}`);
    }
  }
  persist(rollback ? 'rollback-verified' : 'apply-verified');
  console.log(`PASS all ${after.length} records verified; only the planned factual metadata changed.`);
}

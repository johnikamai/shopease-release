import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import photos from '../src/utils/productPhotos.json' with { type: 'json' };
import reviewed from '../src/utils/reviewedProductPhotos.json' with { type: 'json' };
import { productPhoto, productPhotoReview, normalizePhotoName } from '../src/utils/productPhoto.mjs';
const audit = JSON.parse(readFileSync(new URL('../../tools/image-audit/catalog-review.json', import.meta.url), 'utf8'));

const recovery = JSON.parse(readFileSync(new URL('../../tools/image-audit/recovery-review.json', import.meta.url), 'utf8'));
const restored = new Set(recovery.restoredIds);
const historical = JSON.parse(readFileSync(new URL('../../tools/image-audit/release-photo-baseline.json', import.meta.url), 'utf8'));
const holds = JSON.parse(readFileSync(new URL('../../tools/image-audit/rights-held-assets.json', import.meta.url), 'utf8'));
const releaseReview = JSON.parse(readFileSync(new URL('../../tools/image-audit/release-candidate-review.json', import.meta.url), 'utf8'));

test('every approved identity has exactly the reviewed photo and intact image bytes', () => {
  assert.equal(reviewed.length, audit.approved + restored.size + 1 - holds.length);
  for (const row of reviewed) {
    assert.equal(productPhoto(row), row.photo);
    assert.equal(photos[row.name], row.photo);
    assert.equal(productPhotoReview(row).source, row.source);
    const bytes = readFileSync(new URL('../public' + row.photo, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), row.sha256, row.name);
    assert.ok(row.width >= 600 && row.height >= 600, row.name);
    assert.ok(row.creator && row.license && row.reason);
  }
});

test('rejected catalogue entries have no image, including all generated variants', () => {
  const hidden = audit.products.filter(p => p.hidden);
  assert.equal(hidden.length, audit.hidden);
  assert.equal(audit.reviewed, audit.products.length);
  assert.equal(new Set(audit.products.map(p => p.id)).size, audit.reviewed);
  for (const row of hidden.filter(p => !restored.has(p.id) && !releaseReview.newlyRestoredIds.includes(p.id))) {
    assert.equal(productPhoto(row), null, row.name);
    assert.ok(row.reason);
    assert.equal(row.photo, null);
  }
});

test('no base-name, suffix, cross-brand, or cross-category guesses are accepted', () => {
  const row = reviewed[0];
  assert.equal(productPhoto({ ...row, id: row.id + 1 }), null);
  assert.equal(productPhoto({ ...row, name: row.name + ' Pro' }), null);
  assert.equal(productPhoto({ ...row, brand: 'Different brand' }), null);
  assert.equal(productPhoto({ ...row, category: 'Different category' }), null);
  assert.equal(productPhoto({ name: 'Wireless Earbuds' }), null);
  assert.equal(productPhoto(null), null);
});

test('normalization repairs reversible encoding and canonical accents without fuzzy matching', () => {
  assert.equal(normalizePhotoName('Nestl\u00c3\u00a9 dessert Noir'), 'Nestlé dessert Noir');
  assert.equal(normalizePhotoName(' Nestle\u0301 dessert Noir '), 'Nestlé dessert Noir');
  assert.equal(productPhoto({ name: 'Nestlé dessert Noir' }), null, 'rights-held package is not published');
  assert.equal(productPhoto({ name: 'Nestlé unknown item' }), null);
});

test('only distinct local reviewed photographs are shipped in the active mapping', () => {
  const paths = reviewed.map(p => p.photo);
  assert.equal(new Set(paths).size, paths.length);
  assert.equal(new Set(reviewed.map(p => p.sha256)).size, paths.length);
  for (const row of reviewed) assert.match(row.photo, /^\/(?:products|catalog-verified)\/[a-z0-9-]+\.webp$/);
});

test('new licensed source photographs have public attribution and license links', () => {
  const credits = readFileSync(new URL('../public/catalog-verified/CREDITS.html', import.meta.url), 'utf8');
  for (const row of reviewed.filter(p => p.source.startsWith('https:'))) {
    assert.ok(credits.includes(row.source.replaceAll('&', '&amp;')));
    assert.ok(credits.includes(row.licenseUrl));
    assert.ok(row.changes);
  }
});


test('recovery decisions cover all 455 candidates with licensed attribution for every restoration', () => {
  assert.equal(recovery.products.length, 455);
  assert.equal(new Set(recovery.products.map(p => p.id)).size, 455);
  assert.equal(recovery.stillHidden, 455 - restored.size);
  for (const id of restored) {
    const row = historical.find(p => p.id === id);
    assert.ok(row, String(id));
    assert.match(row.source, /^https:\/\//);
    assert.match(row.licenseUrl, /^https:\/\/creativecommons.org\/licenses\//);
    assert.ok(!/NC|ND/.test(row.license));
  }
  for (const row of reviewed.filter(p => p.id >= 1237 && p.id <= 1264)) {
    assert.equal(row.attributionStatus, 'Verified source replacement');
    assert.ok(row.sourceImageId && row.sourceCode);
  }
});

test('the final review classifies every remaining candidate and leaves unapproved identities unmapped', () => {
  const finalReview = JSON.parse(readFileSync(new URL('../../tools/image-audit/final-candidate-review.json', import.meta.url), 'utf8'));
  const prior = JSON.parse(readFileSync(new URL('../../tools/image-audit/recovery-review-batch1.json', import.meta.url), 'utf8'));
  const expectedIds = prior.products.filter(p => p.decision === 'still-hidden').map(p => p.id).sort((a,b) => a-b);
  assert.equal(finalReview.products.length, 447);
  assert.deepEqual(finalReview.products.map(p => p.id).sort((a,b) => a-b), expectedIds);
  assert.equal(finalReview.stillHidden, finalReview.products.filter(p => p.disposition === 'keep-hidden').length);
  for (const row of finalReview.products) {
    assert.ok(row.blocker && row.reason && row.requiredAction && row.identityStatus);
    if (row.disposition === 'keep-hidden' && !releaseReview.newlyRestoredIds.includes(row.id)) assert.equal(productPhoto(row), null, row.name);
    else if (releaseReview.newlyRestoredIds.includes(row.id)) assert.ok(productPhoto(row));
    else { assert.ok(row.identitySource && row.approvedPhotoSource && row.photoLicense); assert.ok(productPhoto(row)); }
  }
});

test('quality replacements use larger source pixels and preserve all other previously approved photos', () => {
  const baseline = JSON.parse(readFileSync(new URL('../../tools/image-audit/recovery-photo-baseline.json', import.meta.url), 'utf8'));
  for (const before of baseline) {
    const current = historical.find(p => p.id === before.id);
    assert.ok(current);
    if ([1259,1263].includes(before.id)) {
      assert.notEqual(current.sha256, before.sha256);
      assert.ok(current.cropWidth >= 1000 && current.cropHeight >= 1000);
      assert.ok(Math.max(current.sourceWidth, current.sourceHeight) >= 1300);
      assert.equal(current.publicationRightsStatus, 'underlying-packaging-review-required');
    } else { assert.equal(current.photo, before.photo); assert.equal(current.sha256, before.sha256); }
  }
});

test('rights-held photos cannot leak through historical DTOs, mappings or public assets', () => {
  assert.equal(holds.length, 27);
  for (const hold of holds) {
    const row = historical.find(p => p.id === hold.id);
    assert.equal(productPhoto(row), null);
    assert.equal(photos[row.name], undefined);
    assert.equal(existsSync(new URL('../public' + hold.originalUrl, import.meta.url)), false);
    // Private image-byte preservation is checked by tools/image-audit/check-images.mjs.
    // A public checkout verifies the publication boundary without redistributing held photos.
    assert.match(hold.sha256, /^[a-f0-9]{64}$/);
    assert.equal(hold.archivedPath, `tools/image-audit/rights-held-assets/${hold.originalUrl.split('/').at(-1)}`);
    assert.equal(productPhoto({ ...row, imageUrl: hold.originalUrl }), null);
  }
});

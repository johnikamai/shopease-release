import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { productPhoto } from '../../frontend/src/utils/productPhoto.mjs';

const read = p => JSON.parse(fs.readFileSync(p,'utf8'));
const photos = read('frontend/src/utils/reviewedProductPhotos.json');
const rights = read('tools/image-audit/image-rights-review.json');
const review = read('tools/image-audit/final-candidate-review.json');
const baseline = read('tools/image-audit/recovery-photo-baseline.json');
const history = read('tools/image-audit/release-photo-baseline.json');
const held = read('tools/image-audit/rights-held-assets.json');
const releaseReview = read('tools/image-audit/release-candidate-review.json');
const credits = fs.readFileSync('frontend/public/catalog-verified/CREDITS.html','utf8');
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
assert.equal(new Set(photos.map(p=>p.id)).size,photos.length);
assert.equal(new Set(photos.map(p=>p.sha256)).size,photos.length);
assert.equal(new Set(photos.map(p=>p.photo)).size,photos.length);
for(const p of photos){
  assert.match(p.photo,/^\/catalog-verified\/[0-9]+(?:-highres)?\.webp$/);
  assert.equal(hash('frontend/public'+p.photo),p.sha256,p.name);
  assert.equal(productPhoto(p),p.photo,p.name);
  assert.match(p.source,/^https:\/\//);
  assert.match(p.licenseUrl,/^https:\/\/creativecommons.org\/licenses\/by(?:-sa)?\//);
  assert(!/NC|ND/.test(p.license));assert(p.creator&&p.changes&&p.reason);
  assert(credits.includes(p.source.replaceAll('&','&amp;'))&&credits.includes(p.licenseUrl),p.name);
  const permission=rights.assets.find(r=>r.id===p.id);
  assert(permission?.photographLicenseVerified);assert.equal(permission.publiclyPublished,true);assert.equal(permission.source,p.source);assert.equal(permission.photoLicense,p.license);
}
for(const original of baseline){
  const p=photos.find(p=>p.id===original.id)||history.find(p=>p.id===original.id);assert(p,'Previously approved identity disappeared');
  if(held.some(h=>h.id===p.id))assert.equal(productPhoto(p),null,'Rights hold bypassed');
  if([1259,1263].includes(p.id)){assert(p.cropWidth>=1000&&p.cropHeight>=1000);assert.notEqual(p.sha256,original.sha256);}
  else {assert.equal(p.sha256,original.sha256);assert.equal(p.photo,original.photo);}
}
for(const [manifest,count] of [['retired-assets',1884],['superseded-package-assets',25],['quality-superseded-assets',2],['rights-held-assets',27]]){
  const entries=read(`tools/image-audit/${manifest}.json`);assert.equal(entries.length,count);
  for(const row of entries)assert.equal(hash(row.archivedPath),row.sha256,row.originalUrl);
}
assert.equal(review.products.length,447);
for(const p of review.products)if(p.disposition==='keep-hidden'&&!releaseReview.newlyRestoredIds.includes(p.id))assert.equal(productPhoto(p),null,p.name);
for(const p of held){assert(!fs.existsSync('frontend/public'+p.originalUrl));assert(!fs.existsSync('frontend/dist'+p.originalUrl));}
assert.equal(releaseReview.products.length,443);assert.equal(releaseReview.stillHidden,442);
console.log(`PASS ${photos.length} distinct public photographs, source/license attribution, historical quality upgrades, all review dispositions and 1,938 archived files.`);
const unresolved=rights.assets.filter(p=>p.underlyingPackagingGrant==='not-recorded');
assert.equal(unresolved.length,rights.packagingGrantsOutstanding);
console.log(`Rights status: ${unresolved.length} food-package artwork/trademark uses still require individual permission or documented use-specific legal review. No blanket clearance is asserted.`);
const publishedUnresolved=unresolved.filter(p=>p.publiclyPublished!==false);
assert.equal(publishedUnresolved.length,rights.publishedPackagingGrantsOutstanding);
console.log(`Public subset: ${photos.length} photographs; ${publishedUnresolved.length} unresolved packaging uses published. ${unresolved.length} uses remain withheld, not cleared.`);
if(process.argv.includes('--commercial')&&publishedUnresolved.length){
  console.error('COMMERCIAL PUBLICATION BLOCKED: see tools/image-audit/image-rights-review.json. Photograph attribution alone does not close these rights issues.');
  process.exitCode=2;
}

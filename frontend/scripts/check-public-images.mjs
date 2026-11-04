import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const photos=JSON.parse(fs.readFileSync(path.join(root,'src/utils/reviewedProductPhotos.json'),'utf8'));
const expected=new Set(photos.map(p=>path.basename(p.photo)));
for(const p of photos){
  assert.equal(p.publicationRightsStatus,'photograph-license-verified',`${p.id}: photo publication rights must be reviewed`);
  assert.match(p.license,/^CC BY(?:-SA)? [234]\.0(?: de)?$/);
  assert(p.creator&&p.source.startsWith('https://')&&p.licenseUrl.startsWith('https://creativecommons.org/licenses/'));
  assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,'public',p.photo))).digest('hex'),p.sha256,p.name);
}
const files=fs.readdirSync(path.join(root,'public/catalog-verified')).filter(f=>f.endsWith('.webp'));
assert.deepEqual(new Set(files),expected,'Public photo directory contains unapproved or missing photographs');
console.log(`PASS publication policy and asset hashes: ${photos.length} approved photographs, no additional published photo assets.`);

// Read-only catalogue/path audit. Image semantics and rights still need review.
import { readFile, writeFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { productImageSources } from '../../frontend/src/utils/productImageSources.mjs';
import { productPhotoReview } from '../../frontend/src/utils/productPhoto.mjs';
const root=fileURLToPath(new URL('../../',import.meta.url));
const response=await fetch('http://localhost:8080/api/products/catalog');
if(!response.ok||response.headers.get('x-shopease-backend')!=='product-service')throw new Error('Local Product owner unavailable');
const catalog=await response.json();
const rows=catalog.map(p=>({id:p.id,name:p.name,sources:productImageSources(p),review:productPhotoReview(p)}));
const paths=[...new Set(rows.flatMap(row=>row.sources).filter(path=>path.startsWith('/')))];
const failures=[];
for(const path of paths){
  try{
    const source=await readFile(join(root,'frontend/public',path));
    const built=await readFile(join(root,'frontend/dist',path));
    if(!source.equals(built))failures.push({path,problem:'build differs from source'});
    if((await stat(join(root,'frontend/public',path))).size===0)failures.push({path,problem:'empty file'});
  }catch{failures.push({path,problem:'missing source/build file'});}
}
const queue=[...paths];
await Promise.all(Array.from({length:8},async()=>{
  while(queue.length){const path=queue.shift();const r=await fetch('http://localhost:5173'+path,{signal:AbortSignal.timeout(10000)});
    if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))failures.push({path,problem:'HTTP '+r.status});
    await r.arrayBuffer();
  }
}));
const summary={catalogue:rows.length,withImageSource:rows.filter(r=>r.sources.length).length,placeholders:rows.filter(r=>!r.sources.length).length,reviewedCorrections:rows.filter(r=>r.review).length,uniqueLocalPaths:paths.length,failures};
await writeFile(join(root,'.local/final-development/image-coverage.json'),JSON.stringify({summary,rows},null,2));
console.log(JSON.stringify(summary,null,2));
console.log('Path/content checks do not certify product identity, exact variant or image usage rights.');
if(failures.length)process.exitCode=1;

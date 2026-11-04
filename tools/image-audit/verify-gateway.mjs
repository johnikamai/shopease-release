import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { bundlePercentFor } from '../../frontend/src/utils/cartCalculations.js';
import { productImageSources } from '../../frontend/src/utils/productImageSources.mjs';
import { createRequire } from 'node:module';
const isolated=process.env.SHOPEASE_ISOLATED_TESTS==='1';
const testEnvironment=isolated?createRequire(import.meta.url)('../tests/test-environment.cjs')():null;
const audit=JSON.parse(fs.readFileSync('tools/image-audit/catalog-review.json','utf8'));
const approved=JSON.parse(fs.readFileSync('frontend/src/utils/reviewedProductPhotos.json','utf8'));
const releaseMode=process.argv.includes('--release');
const finalMode=releaseMode||process.argv.includes('--final-review');
const recoveryMode=finalMode||process.argv.includes('--recovery');
const recovery=recoveryMode?JSON.parse(fs.readFileSync('tools/image-audit/recovery-review.json','utf8')):{restoredIds:[]};
if(releaseMode)recovery.restoredIds.push(...JSON.parse(fs.readFileSync('tools/image-audit/release-candidate-review.json','utf8')).newlyRestoredIds);
const corrections=releaseMode?[]:finalMode?JSON.parse(fs.readFileSync('tools/image-audit/final-metadata-corrections.json','utf8')).products:recoveryMode?[...JSON.parse(fs.readFileSync('tools/image-audit/specification-corrections.json','utf8')).products,...JSON.parse(fs.readFileSync('tools/image-audit/final-metadata-corrections.json','utf8')).products]:[];
const baselineDirectory=releaseMode?'.local/release-preparation':finalMode?'.local/catalog-final-review':recoveryMode?'.local/catalog-recovery':'.local/image-cleanup';
const outputDirectory=isolated?testEnvironment.directory:baselineDirectory;
const baselineFile=process.env.IMAGE_AUDIT_BASELINE_FILE||baselineDirectory+'/catalogue-before.json';
const archiveRoot=path.resolve(process.env.IMAGE_AUDIT_ARCHIVE_ROOT||'.');
const archiveBytes=entry=>{
  const file=path.resolve(archiveRoot,entry.archivedPath);
  assert(file.startsWith(archiveRoot+path.sep),'Archive path escapes approved read-only input root');
  return fs.readFileSync(file);
};
const before=JSON.parse(fs.readFileSync(baselineFile,'utf8'));
const fixtures=JSON.parse(fs.readFileSync(isolated?testEnvironment.fixtures:'.local/auth-phase-fixtures.json','utf8'));
const passed=[];
const pass=(name,details={})=>{passed.push({name,...details});console.log('PASS '+name);};
const base=(testEnvironment?.base||'http://localhost:8080').replace(/\/$/,'')+'/api';
const frontend=process.env.IMAGE_AUDIT_FRONTEND_ORIGIN||(isolated?'http://localhost:5174':'http://localhost:5173');
if(isolated){const target=new URL(frontend);assert(['localhost','127.0.0.1'].includes(target.hostname)&&['5173','5174'].includes(target.port),'Isolated image checks must use the approved loopback frontend');}
async function call(route,{token,method='GET',body,status=200,owner='product-service'}={}){
 const r=await fetch(base+route,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(30000)});
 assert.equal(r.status,status,route);assert.equal(r.headers.get('x-shopease-backend'),owner,route);return r.json();
}
async function login(who){return call('/auth/login',{method:'POST',body:{username:who.username,password:who.password},owner:'auth-service'});}
const admin=await login(fixtures.admin),customer=await login(fixtures.customer);
const rows=await call('/products'),ids=new Set(rows.map(p=>p.id));
assert.deepEqual([...ids].sort((a,b)=>a-b),approved.map(p=>p.id).sort((a,b)=>a-b));
for(const p of rows)assert.deepEqual(productImageSources(p),[p.imageUrl]);
pass(`Gateway public catalogue contains exactly the ${approved.length} reviewed identities and URLs`);
const all=await call('/admin/catalog/products',{token:admin.token});
const originalIds=new Set(before.map(p=>p.id));
const originalRows=all.filter(p=>originalIds.has(p.id));
assert.equal(originalRows.length,before.length);
if(isolated)assert(all.filter(p=>!originalIds.has(p.id)).every(p=>p.storefrontHidden),'Synthetic test products must be hidden');
else assert.equal(all.length,before.length);
const byId=new Map(all.map(p=>[p.id,p]));
for(const old of before){const p=byId.get(old.id),correction=corrections.find(c=>c.id===old.id);for(const key of Object.keys(old).filter(k=>!['imageUrl','storefrontHidden','version'].includes(k)))assert.deepEqual(p[key],key==='specifications'&&correction?correction.specifications:key==='description'&&correction&&Object.hasOwn(correction,'description')?correction.description:old[key],old.id+'.'+key);}
const stillHidden=audit.products.filter(p=>p.hidden&&!recovery.restoredIds.includes(p.id));
for(const p of stillHidden){assert(byId.get(p.id).storefrontHidden);assert.equal(byId.get(p.id).imageUrl,null);assert(!ids.has(p.id));}
pass(`All ${all.length} records, prices, stock and other fields preserved except ${corrections.length} journaled factual-metadata corrections; ${stillHidden.length} rejected entries remain hidden`);
if(finalMode){const status=await call('/admin/catalog/status',{token:admin.token});assert.equal(status.totalProducts,all.length);assert.equal(status.visibleProducts,rows.length);assert.equal(status.hiddenProducts,all.length-rows.length);pass('Admin counts distinguish all stored records from customer-visible and hidden records');}
const catalog=await call('/products/catalog');assert.deepEqual(new Set(catalog.map(p=>p.id)),ids);
for(const query of ['Apex','Wireless Earbuds','Tyre Inflator']){const s=await call('/products/search?q='+encodeURIComponent(query));assert(s.results.every(p=>ids.has(p.id)));}
pass('Catalogue and search exclude all rejected entries');
for(const p of approved){const detail=await call('/products/'+p.id);assert.equal(detail.imageUrl,p.photo);const r=await fetch(frontend+p.photo);assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/^image\//);const bytes=Buffer.from(await r.arrayBuffer());assert.equal(createHash('sha256').update(bytes).digest('hex'),p.sha256);const built=fs.readFileSync('frontend/dist'+p.photo);assert.equal(createHash('sha256').update(built).digest('hex'),p.sha256);}
pass(`All ${approved.length} detail records, frontend HTTP images and production asset hashes verified`);
const hidden=await call('/products/6');assert(hidden.storefrontHidden);assert.deepEqual(productImageSources(hidden),[]);
await call('/orders/quote',{method:'POST',token:customer.token,owner:'order-service',status:400,body:{customerId:customer.customerId,paymentMethod:'CASH',shippingAddress:'Local image verification address',items:[{productId:6,quantity:1}]}});
pass('Hidden products retain detail/history access but cannot be quoted for purchase');
for(const id of [1039,1040,1041,1046,6]){const recs=await call('/products/'+id+'/recommendations',{owner:'recommendation-service'});for(const p of recs){assert(ids.has(p.id));assert.equal(p.imageUrl,byId.get(p.id).imageUrl);assert.deepEqual(productImageSources(p),[p.imageUrl]);}}
const personal=await call('/recommendations/personalized?limit=24',{token:customer.token,owner:'recommendation-service'});for(const p of personal){assert(ids.has(p.id));assert.deepEqual(productImageSources(p),[byId.get(p.id).imageUrl]);}
pass('Related and personalized recommendations use only current visible products and their approved photos',{personalizedCount:personal.length});
const wish=await call('/wishlist/customer/'+customer.customerId,{token:customer.token,owner:'order-service'});for(const item of wish){const p=item.product;if(ids.has(p.id))assert.deepEqual(productImageSources(p),[byId.get(p.id).imageUrl]);else assert.deepEqual(productImageSources(p),[]);}
pass('Wishlist resolves approved photos and suppresses rejected historical images',{wishlistItems:wish.length});
const foods=rows.filter(p=>(releaseMode||p.category==='Groceries & Food')&&p.stockQuantity>2).slice(0,4);
assert.equal(foods.length,4,'Checkout cases require four actual purchasable products');
const cents=n=>Math.round(Number(n)*100);
for(const [label,items] of [['one',foods.slice(0,1).map(p=>({productId:p.id,quantity:1}))],['two',foods.slice(0,2).map(p=>({productId:p.id,quantity:1}))],['three',foods.slice(0,3).map(p=>({productId:p.id,quantity:1}))],['four',foods.map(p=>({productId:p.id,quantity:1}))],['quantity',foods.slice(0,1).map(p=>({productId:p.id,quantity:2}))]]){
 const q=await call('/orders/quote',{method:'POST',token:customer.token,owner:'order-service',body:{customerId:customer.customerId,paymentMethod:'CASH',shippingAddress:'Local image verification address',items}});
 const sub=items.reduce((sum,l)=>sum+cents(byId.get(l.productId).price)*l.quantity,0);assert.equal(cents(q.subtotal),sub);assert.equal(cents(q.bundleDiscount),Math.round(sub*bundlePercentFor(items.length)));
 const goods=sub-cents(q.couponDiscount)-cents(q.bundleDiscount)-cents(q.tierDiscount);assert.equal(cents(q.tax),Math.round(goods*0.18));assert.equal(cents(q.shipping),sub>=99900?0:4900);assert.equal(cents(q.total),goods+cents(q.tax)+cents(q.shipping));
 pass('Frontend/Gateway checkout quote parity: '+label,{total:q.total});
}
await call('/admin/catalog/reseed',{method:'POST',token:admin.token,body:{},status:409});
pass('Disabled demo reseeding cannot reintroduce rejected catalogue entries');
if(recoveryMode){
 const archived=JSON.parse(fs.readFileSync('tools/image-audit/retired-assets.json','utf8'));
 const entries=Array.isArray(archived)?archived:archived.assets;
 assert.equal(entries.length,1884);
 for(const entry of entries){const bytes=archiveBytes(entry);assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.sha256);}
 pass('All 1,884 archived assets retain their recorded hashes');
 const superseded=JSON.parse(fs.readFileSync('tools/image-audit/superseded-package-assets.json','utf8'));assert.equal(superseded.length,25);
 for(const entry of superseded){assert.equal(createHash('sha256').update(archiveBytes(entry)).digest('hex'),entry.sha256);assert(!fs.existsSync('frontend/public'+entry.originalUrl));assert(!fs.existsSync('frontend/dist'+entry.originalUrl));}
 pass('All 25 superseded package assets preserved outside public and production output');
 if(finalMode){const quality=JSON.parse(fs.readFileSync('tools/image-audit/quality-superseded-assets.json','utf8'));assert.equal(quality.length,2);for(const entry of quality){assert.equal(createHash('sha256').update(archiveBytes(entry)).digest('hex'),entry.sha256);assert(!fs.existsSync('frontend/public'+entry.originalUrl));assert(!fs.existsSync('frontend/dist'+entry.originalUrl));}pass('Both low-resolution photos preserved in the quality archive and replaced in the public build');}
 const credits=await fetch(frontend+'/catalog-verified/CREDITS.html');assert.equal(credits.status,200);const html=await credits.text();
 for(const row of approved)assert(html.includes(row.source.replaceAll('&','&amp;'))&&html.includes(row.licenseUrl));
 pass('Public photograph attribution includes every current source and license');
 for(const correction of releaseMode?JSON.parse(fs.readFileSync('tools/image-audit/final-metadata-corrections.json','utf8')).products:corrections){
  await call(`/admin/catalog/products/${correction.id}/specifications`,{method:'PUT',token:customer.token,status:403,body:{}});
  await call(`/admin/catalog/products/${correction.id}/specifications`,{method:'PUT',token:admin.token,status:409,body:{expectedVersion:-1,expectedName:correction.name,expectedSpecifications:correction.beforeSpecifications,specifications:correction.specifications,source:correction.source}});
 }
 pass('Gateway denies customer metadata corrections and stale admin corrections');
}
if(releaseMode){
 const held=JSON.parse(fs.readFileSync('tools/image-audit/rights-held-assets.json','utf8'));
 for(const p of held){
  assert(byId.get(p.id).storefrontHidden);assert.equal(byId.get(p.id).imageUrl,null);assert(!ids.has(p.id));
  const response=await fetch(frontend+p.originalUrl);assert(!response.headers.get('content-type')?.startsWith('image/'),'Rights-held photo is still served');
  assert(!fs.existsSync('frontend/dist'+p.originalUrl));
  await call('/orders/quote',{method:'POST',token:customer.token,owner:'order-service',status:400,body:{customerId:customer.customerId,paymentMethod:'CASH',shippingAddress:'Local release verification',items:[{productId:p.id,quantity:1}]}});
 }
 pass('All 27 rights-held products and photos are unpublished and rejected for purchase');
 assert.equal(rows.length,15);assert.equal(originalRows.length,1317);assert.equal(originalRows.filter(p=>p.storefrontHidden).length,1302);
 pass('Release count reconciliation: 41 + 1 verified restoration - 27 rights holds = 15 visible; 1,302 hidden');
 for(const [route,owner] of [['/orders/customer/'+customer.customerId,'order-service'],['/payments/customer/'+customer.customerId,'payment-service'],['/notifications/customer/'+customer.customerId,'notification-service']]){
   await call(route,{token:customer.token,owner});
 }
 pass('Authenticated customer history reads route to Order, Payment and Notification owners');
 await call('/admin/catalog/products',{token:customer.token,status:403});
 await call('/admin/staff/summary',{token:customer.token,status:403});
 await call('/admin/staff/summary',{token:admin.token});
 await call('/admin/staff',{token:admin.token,owner:'auth-service'});
 pass('Customer/admin role boundaries protect catalog and staff administration');
}
fs.writeFileSync(outputDirectory+'/gateway-verification.json',JSON.stringify({passed,failed:[],visible:rows.length,retained:all.length,hiddenByAudit:stillHidden.length},null,2));
console.log('SUCCESS '+passed.length+' verification groups; no orders, payments, inventory or customer records changed.');

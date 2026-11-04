const env = require('./test-environment.cjs')();
// Local-only verification and reversible hiding of explicitly named test fixtures.
// Original customer/product rows and all financial history are retained.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.API_URL || env.base;
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(base).hostname), 'Fixture maintenance is local-only');
const fixtures = JSON.parse(fs.readFileSync(env.fixtures, 'utf8'));
const synthetic = /^(?:(?:Order migration verification|Group migration|Payment verification|Unpaid return verification|Browser group product|Catalogue regression) \d{13}|Cart parity verification \d{13} \d+(?:\.\d+)?)$/;
async function call(path, { method='GET', body, token=fixtures.admin.token, status=200, owner='product-service' }={}) {
  const response=await fetch(base+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(30000)});
  const raw=await response.text(); assert.equal(response.status,status,`${method} ${path}: ${raw.slice(0,200)}`);
  assert.equal(response.headers.get('x-shopease-backend'),owner);
  console.log(`PASS ${method} ${path} -> ${response.status} [${owner}]`);
  try { return JSON.parse(raw); } catch { return raw; }
}
async function main() {
  await call('/api/admin/catalog/products',{token:null,status:401});
  await call('/api/admin/catalog/products',{token:fixtures.customer.token,status:403});
  await call('/api/products',{method:'POST',body:{},status:400});
  const draft={name:'Catalogue regression '+Date.now(),category:'Electronics',price:100,stockQuantity:5,brand:'Recorded brand',specifications:'USB-C; Not waterproof'};
  const product=await call('/api/products',{method:'POST',body:draft,status:201});
  try {
    await call('/api/products/'+product.id,{method:'PUT',body:{...draft,brand:'Updated brand',price:125}});
    const row=(await call('/api/products/catalog')).find(p=>p.id===product.id);
    assert.equal(row.brand,'Updated brand');assert.equal(row.specifications,draft.specifications);
    const qa=await call(`/api/products/${product.id}/ask`,{method:'POST',token:null,body:{question:'Is this waterproof?'}});
    assert.match(qa.answer,/Not waterproof/);assert(!qa.answer.includes('offers water resistance'));
    await call(`/api/admin/catalog/products/${product.id}/visibility`,{method:'PUT',token:fixtures.customer.token,body:{hidden:true},status:403});
    await call(`/api/admin/catalog/products/${product.id}/visibility`,{method:'PUT',body:{hidden:true}});
    assert(!(await call('/api/products')).some(p=>p.id===product.id));
    assert(!(await call('/api/products/search?q='+encodeURIComponent(draft.name))).results.some(p=>p.id===product.id));
    assert.equal((await call('/api/products/'+product.id)).storefrontHidden,true);
    assert((await call('/api/admin/catalog/products')).some(p=>p.id===product.id));
    await call('/api/orders/quote',{method:'POST',token:fixtures.customer.token,owner:'order-service',status:400,body:{customerId:fixtures.customer.customerId,paymentMethod:'CASH',shippingAddress:'Synthetic test address Hyderabad',items:[{productId:product.id,quantity:1}]}});
    await call(`/api/admin/catalog/products/${product.id}/visibility`,{method:'PUT',body:{hidden:false}});
    assert((await call('/api/products')).some(p=>p.id===product.id));
  } finally {
    await call(`/api/admin/catalog/products/${product.id}/visibility`,{method:'PUT',body:{hidden:true}});
  }
  const before=await call('/api/admin/catalog/products');
  const candidates=before.filter(p=>synthetic.test(p.name));
  const changed=[];
  for (const p of candidates.filter(p=>!p.storefrontHidden)) {
    await call(`/api/admin/catalog/products/${p.id}/visibility`,{method:'PUT',body:{hidden:true}});
    changed.push({id:p.id,name:p.name});
  }
  const publicRows=await call('/api/products');
  const retained=await call('/api/admin/catalog/products');
  assert.equal(retained.length,before.length,'No product rows may be deleted');
  assert(publicRows.every(p=>!synthetic.test(p.name)),'Synthetic fixtures must not appear in storefront');
  assert(retained.filter(p=>synthetic.test(p.name)).every(p=>p.storefrontHidden));
  fs.mkdirSync(env.directory+'/final-development',{recursive:true});
  fs.writeFileSync(env.directory+'/final-development/catalog-visibility.json',JSON.stringify({changed,hiddenSyntheticCount:candidates.length,publicCount:publicRows.length,retainedCount:retained.length},null,2));
  console.log(`SUCCESS: Catalogue validation, real metadata, hidden-product authorization/search/checkout and restoration; ${candidates.length} synthetic products hidden, ${publicRows.length} visible; all ${retained.length} rows retained.`);
}
main().catch(error=>{console.error('FAIL '+error.message);process.exitCode=1;});

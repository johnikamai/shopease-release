// Read-only checks. No account creation, checkout, external messaging, or database mutation.
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';

const local=process.argv.includes('--local');
const raw=process.env.STAGING_API_ORIGIN || (local?'http://127.0.0.1:9080':'');
assert(raw,'Set STAGING_API_ORIGIN to the approved HTTPS Gateway origin.');
const base=new URL(raw);
assert(!base.username&&!base.password&&!base.search&&!base.hash&&base.pathname==='/','Use an origin without credentials, query or path.');
if(local)assert.equal(base.origin,'http://127.0.0.1:9080','Local checks must use the isolated Gateway, never port 8080.');
else {
  assert.equal(base.protocol,'https:','Staging must use verified HTTPS; never disable certificate verification.');
  assert.equal(process.env.APPROVED_STAGING_ORIGIN,base.origin,'Set APPROVED_STAGING_ORIGIN only after owner approval of this exact target.');
  assert(!/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(base.hostname),'Use the approved hosted origin.');
}
const frontend=process.env.STAGING_FRONTEND_ORIGIN || (local?'http://localhost:5173':'');
assert(frontend,'Set the exact allowed STAGING_FRONTEND_ORIGIN.');
const checks=[];
async function request(path,status,owner,headers={}) {
  const response=await fetch(new URL(path,base),{headers,signal:AbortSignal.timeout(15000),redirect:'error'});
  assert.equal(response.status,status,`${path}: unexpected status`);
  if(owner)assert.equal(response.headers.get('x-shopease-backend'),owner,`${path}: incorrect owner`);
  checks.push({path,status,owner});return response;
}
await request('/api/health',200,'auth-service');
const products=await (await request('/api/products',200,'product-service')).json();
assert(Array.isArray(products)&&products.length>0);
assert(products.every(p=>!p.storefrontHidden),'Hidden product reached public list.');
for(const [path,owner] of [
  ['/api/staff/me','auth-service'],['/api/orders/customer/1','order-service'],
  ['/api/notifications/customer/1','notification-service'],['/api/admin/dashboard','recommendation-service'],
]) await request(path,401,owner);
const preflight=await fetch(new URL('/api/products',base),{method:'OPTIONS',headers:{Origin:frontend,'Access-Control-Request-Method':'GET','Access-Control-Request-Headers':'Authorization,Content-Type,Idempotency-Key'},signal:AbortSignal.timeout(15000)});
assert([200,204].includes(preflight.status));assert.equal(preflight.headers.get('access-control-allow-origin'),frontend);
const denied=await fetch(new URL('/api/products',base),{method:'OPTIONS',headers:{Origin:'https://unapproved-origin.invalid','Access-Control-Request-Method':'GET'},signal:AbortSignal.timeout(15000)});
assert.notEqual(denied.headers.get('access-control-allow-origin'),'https://unapproved-origin.invalid');
const latencies=[];let next=0;
async function reader(){while(next++<30){const began=performance.now();const response=await fetch(new URL('/api/products',base),{signal:AbortSignal.timeout(15000)});assert.equal(response.status,200);assert.equal(response.headers.get('x-shopease-backend'),'product-service');await response.arrayBuffer();latencies.push(performance.now()-began);}}
await Promise.all(Array.from({length:3},reader));assert.equal(latencies.length,30);latencies.sort((a,b)=>a-b);
console.log(JSON.stringify({mode:local?'isolated-local':'approved-staging-read-only',checks,exactCorsOrigin:frontend,unapprovedCorsOriginDenied:true,readOnlySample:{requests:30,concurrency:3,p95Milliseconds:Math.round(latencies[Math.ceil(latencies.length*.95)-1])},writes:0,realProviderCalls:0,productionReadiness:false},null,2));

const env = require('./test-environment.cjs')({readOnly:true});
const assert=require('node:assert/strict'),fs=require('node:fs');
async function main(){
 const config=fs.readFileSync('api-gateway/src/main/resources/application.yml','utf8');
 assert(!/8087|COMPATIBILITY_URI|monolith-compatibility/.test(config),'Gateway retains a legacy monolith route');
 assert(!/[,=]\/(?:images|products|product-photos)\/\*\*/.test(config),'Gateway exposes unreviewed legacy static images');
 console.log('PASS Gateway configuration contains no legacy fallback');
 const response=await fetch(env.base+'/api/health',{signal:AbortSignal.timeout(10000)});
 assert.equal(response.status,200,'Existing GET /api/health contract must be served through Gateway');
 assert.equal(response.headers.get('x-shopease-backend'),'auth-service');
 console.log('PASS GET /api/health -> 200 [auth-service]');
 for(const url of ['/images/1.jpg','/products/off-chocapic.webp','/product-photos/wireless-earbuds.webp']){
  const denied=await fetch(env.base+url,{signal:AbortSignal.timeout(10000)});
  assert.equal(denied.status,404,url);
  assert(!denied.headers.get('content-type')?.startsWith('image/'),url);
 }
 console.log('PASS Legacy static-image URLs are not publicly routed');
}
main().catch(error=>{console.error('FAIL '+error.message);process.exitCode=1});

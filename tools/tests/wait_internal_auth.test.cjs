const test=require('node:test'),assert=require('node:assert/strict');
const wait=require('./wait_internal_auth.cjs');
const response=(status,owner='recommendation-service')=>({status,headers:new Headers({'x-shopease-backend':owner}),text:async()=>''});
test('startup waits for downstream registry propagation before accepting readiness',async()=>{
 let requests=0;await wait({base:'http://127.0.0.1:9080',token:'synthetic-placeholder',fetchImpl:async()=>response(++requests===1?503:200),pause:async()=>{}});assert.equal(requests,2);
});
test('authentication failure is not hidden by readiness retries',async()=>{
 let requests=0;await assert.rejects(wait({base:'http://127.0.0.1:9080',token:'synthetic-placeholder',fetchImpl:async()=>{requests++;return response(401);},pause:async()=>{}}),/non-503/);assert.equal(requests,1);
});
test('a successful response from the wrong owner cannot satisfy readiness',async()=>{
 await assert.rejects(wait({base:'http://127.0.0.1:9080',token:'synthetic-placeholder',fetchImpl:async()=>response(200,'legacy-backend')}),/wrong owner/);
});
test('unready discovery has a bounded deadline and fails closed',async()=>{
 await assert.rejects(wait({base:'http://127.0.0.1:9080',token:'synthetic-placeholder',timeoutMs:0,fetchImpl:async()=>response(503)}),/deadline exceeded/);
});

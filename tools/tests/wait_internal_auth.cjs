const assert=require('node:assert/strict');

// Discovery is eventually consistent: UP in Eureka does not attest a downstream client's registry cache.
// This is a startup gate, not a retry around a failed feature assertion. Only unready 503 is retried.
module.exports=async function waitForInternalAuth({base,token,fetchImpl=fetch,timeoutMs=60000,pause=()=>new Promise(resolve=>setTimeout(resolve,1000))}){
 const deadline=Date.now()+timeoutMs;
 while(Date.now()<deadline){
  const response=await fetchImpl(base+'/api/recommendations/personalized',{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(15000)});
  await response.text();
  if(response.status===503){await pause();continue;}
  assert.equal(response.status,200,'Authenticated cross-service readiness failed; non-503 errors are not retried');
  assert.equal(response.headers.get('x-shopease-backend'),'recommendation-service','Readiness reached the wrong owner');
  return;
 }
 throw new Error('Authenticated discovery readiness deadline exceeded; no feature tests may claim success');
};

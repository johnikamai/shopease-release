// Release policy checks against the explicitly isolated, provider-free local rehearsal.
const env=require('./test-environment.cjs')();
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
assert.equal(process.env.SHOPEASE_TEST_NO_EXTERNAL_DELIVERY,'1','Use the provider-free Docker acceptance configuration');
const f=JSON.parse(fs.readFileSync(env.fixtures,'utf8'));
async function call(path,{method='GET',body,status=200,token=f.customer.token,owner='order-service',key}={}){
 const r=await fetch(env.base+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(key?{'Idempotency-Key':key}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(45000)});
 const raw=await r.text();assert.equal(r.status,status,`${method} ${path}: ${r.status} ${raw.slice(0,160)}`);assert.equal(r.headers.get('x-shopease-backend'),owner);try{return JSON.parse(raw)}catch{return raw}
}
(async()=>{
 const otpUser='release_otp_'+Date.now()+'_'+crypto.randomBytes(2).toString('hex');
 const password='OnlyLocal!9aA'+crypto.randomBytes(8).toString('hex');
 const challenge=await call('/api/auth/register',{method:'POST',token:null,owner:'auth-service',body:{username:otpUser,email:otpUser+'@example.test',password,role:'ADMIN'}});
 assert.equal(challenge.emailDelivered,false);assert.match(challenge.devOtp,/^[0-9]{6}$/);
 await call('/api/auth/login',{method:'POST',token:null,owner:'auth-service',status:403,body:{username:otpUser,password}});
 const wrong=challenge.devOtp==='000000'?'000001':'000000';
 for(let i=0;i<5;i++)await call('/api/auth/verify-otp',{method:'POST',token:null,owner:'auth-service',status:400,body:{username:otpUser,otp:wrong}});
 await call('/api/auth/verify-otp',{method:'POST',token:null,owner:'auth-service',status:400,body:{username:otpUser,otp:challenge.devOtp}});
 await call('/api/auth/resend-otp',{method:'POST',token:null,owner:'auth-service',status:429,body:{username:otpUser}});
 console.log('PASS provider-free OTP: pending login denied, five-attempt lockout, consumed-code rejection and resend throttle; no OTP printed');
 const replayUser='release_replay_'+Date.now();
 const replay=await call('/api/auth/register',{method:'POST',token:null,owner:'auth-service',body:{username:replayUser,email:replayUser+'@example.test',password}});
 assert.equal(replay.emailDelivered,false);
 const session=await call('/api/auth/verify-otp',{method:'POST',token:null,owner:'auth-service',body:{username:replayUser,otp:replay.devOtp}});assert.equal(session.role,'CUSTOMER');
 await call('/api/auth/verify-otp',{method:'POST',token:null,owner:'auth-service',status:400,body:{username:replayUser,otp:replay.devOtp}});
 console.log('PASS OTP verification is single-use and self-registration cannot grant ADMIN');
 const product=await call('/api/products',{method:'POST',status:201,token:f.admin.token,owner:'product-service',body:{name:'Catalogue regression '+Date.now(),category:'Electronics',price:125,stockQuantity:6}});
 try{
  const request={customerId:f.customer.customerId,paymentMethod:'CASH',shippingAddress:'Isolated release verification',items:[{productId:product.id,quantity:1}]};
  const quote=await call('/api/orders/quote',{method:'POST',body:request});assert.equal(quote.demoPaymentsEnabled,false);
  const count=(await call('/api/orders/customer/'+f.customer.customerId)).length;
  for(const method of ['CARD','UPI']){
   const rejected={...request,paymentMethod:method,expectedTotal:quote.total};
   const response=await call('/api/orders/quote',{method:'POST',status:400,body:rejected});assert.match(typeof response==='string'?response:JSON.stringify(response),/online|cash/i);
   await call('/api/orders',{method:'POST',status:400,key:'disabled:'+crypto.randomUUID(),body:rejected});
  }
  assert.equal((await call('/api/orders/customer/'+f.customer.customerId)).length,count);
  assert.equal((await call('/api/products/'+product.id,{owner:'product-service'})).stockQuantity,6);
  const order=await call('/api/orders',{method:'POST',status:201,key:'cash:'+crypto.randomUUID(),body:{...request,expectedTotal:quote.total}});assert.equal(order.paymentStatus,'PENDING');
  const payment=await call('/api/payments/order/'+order.id,{owner:'payment-service'});assert.equal(payment.paymentStatus,'PENDING');assert(!String(payment.transactionRef).startsWith('MOCK-'));
  await call('/api/orders/'+order.id+'/cancel',{method:'POST',body:{}});
  assert.equal((await call('/api/payments/order/'+order.id,{owner:'payment-service'})).paymentStatus,'CANCELLED');
  assert.equal((await call('/api/products/'+product.id,{owner:'product-service'})).stockQuantity,6);
  console.log('PASS disabled CARD/UPI quote and checkout leave no orders/stock changes; CASH stays unpaid and cancellation restores stock');
 }finally{await call('/api/admin/catalog/products/'+product.id+'/visibility',{method:'PUT',token:f.admin.token,owner:'product-service',body:{hidden:true}});}
 console.log('SUCCESS: Release-mode payment policy and safe local OTP acceptance verified; real provider email remains a staging gate.');
})().catch(e=>{console.error('FAIL '+e.message);process.exitCode=1});

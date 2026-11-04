const env=require('./test-environment.cjs')();
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const f=JSON.parse(fs.readFileSync(env.fixtures,'utf8'));
async function call(path,{method='GET',body,admin=false,key,status=200}={}){
 const r=await fetch(env.base+'/api'+path,{method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+(admin?f.admin.token:f.customer.token),...(key?{'Idempotency-Key':key}:{})},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(45000)});
 const text=await r.text();assert.equal(r.status,status,`${path}: ${r.status} ${text.slice(0,160)}`);return text?JSON.parse(text):null;
}
(async()=>{
 const product=await call('/products',{method:'POST',admin:true,status:201,body:{name:'Checkout concurrency verification '+Date.now(),category:'Electronics',price:100,stockQuantity:20}});
 const orders=[];
 try{
  for(let i=0;i<8;i++){
   const request={customerId:f.customer.customerId,paymentMethod:'CASH',shippingAddress:'Isolated concurrency test address',items:[{productId:product.id,quantity:1}]};
   request.expectedTotal=(await call('/orders/quote',{method:'POST',body:request})).total;
   const key='concurrent:'+crypto.randomUUID();
   const pair=await Promise.all([call('/orders',{method:'POST',body:request,key,status:201}),call('/orders',{method:'POST',body:request,key,status:201})]);
   assert.equal(pair[0].id,pair[1].id);orders.push(pair[0]);
   assert.equal((await call('/products/'+product.id)).stockQuantity,19-i);
   console.log('PASS concurrent duplicate CASH checkout '+(i+1)+': same order ID, one stock deduction');
  }
  assert.equal(new Set(orders.map(o=>o.id)).size,8);
 }finally{
  for(const order of orders){await call('/orders/'+order.id+'/cancel',{method:'POST',body:{}});await call('/orders/'+order.id+'/cancel',{method:'POST',body:{}});}
  await call('/admin/catalog/products/'+product.id+'/visibility',{method:'PUT',admin:true,body:{hidden:true}});
 }
 assert.equal((await call('/products/'+product.id)).stockQuantity,20);
 for(const order of orders){const p=await call('/payments/order/'+order.id);assert.equal(p.paymentStatus,'CANCELLED');}
 console.log('PASS repeated cancellation restores original fixture stock and leaves all eight unpaid CASH ledgers CANCELLED');
 console.log('SUCCESS: Concurrent checkout retry/recovery regression passed; no original product was changed.');
})().catch(e=>{console.error('FAIL '+e.message);process.exitCode=1});

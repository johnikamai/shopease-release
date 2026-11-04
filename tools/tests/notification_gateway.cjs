const env = require('./test-environment.cjs')();
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const f=JSON.parse(fs.readFileSync(env.fixtures,'utf8'));
const key=fs.readFileSync(env.settings,'utf8').split(/\r?\n/).find(l=>l.startsWith('services.internal-key=')).split('=').slice(1).join('=');
async function call(path,{method='GET',body,internal=false,token=f.customer.token,status=200,owner='notification-service'}={}){const r=await fetch((internal?env.notification:env.base)+path,{method,headers:{'Content-Type':'application/json',...(internal?{'X-Service-Key':key}:{Authorization:'Bearer '+token})},body:body?JSON.stringify(body):undefined});const raw=await r.text();assert.equal(r.status,status,`${path}: ${raw.slice(0,200)}`);if(!internal)assert.equal(r.headers.get('x-shopease-backend'),owner);console.log(`PASS ${method} ${path} -> ${r.status}`);try{return JSON.parse(raw)}catch{return raw}}
async function main(){
 // Other suites leave legitimate asynchronous order events in flight. Give this
 // read-state oracle its own customer so those events cannot invalidate zero.
 const username='notification_'+Date.now()+'_'+crypto.randomBytes(2).toString('hex');
 const password='OnlyLocal!9aA'+crypto.randomBytes(10).toString('hex');
 const challenge=await call('/api/auth/register',{method:'POST',owner:'auth-service',body:{username,email:username+'@example.test',password}});
 assert.equal(challenge.emailDelivered,false);assert(challenge.devOtp,'Use the safe local provider-free OTP configuration');
 f.customer=await call('/api/auth/verify-otp',{method:'POST',owner:'auth-service',body:{username,otp:challenge.devOtp}});
 const message='Native event verification '+crypto.randomUUID();const event={id:crypto.randomUUID(),kind:'NOTIFY',payload:{customerId:f.customer.customerId,type:'ORDER',message,subject:'Migration verification',html:message}};await call('/internal/events',{internal:true,method:'POST',body:event});await call('/internal/events',{internal:true,method:'POST',body:event});const list=await call('/api/notifications/customer/'+f.customer.customerId);const rows=list.notifications.filter(n=>n.message===message);assert.equal(rows.length,1);assert(list.unread>0);await call('/api/notifications/'+rows[0].id+'/read',{method:'PUT',body:{}});await call('/api/notifications/customer/'+f.customer.customerId+'/read-all',{method:'PUT',body:{}});assert.equal((await call('/api/notifications/customer/'+f.customer.customerId+'/unread-count')).unread,0);const late={...event,id:crypto.randomUUID(),payload:{...event.payload,message:message+' after read-all'}};
 await call('/internal/events',{internal:true,method:'POST',body:late});
 assert.equal((await call('/api/notifications/customer/'+f.customer.customerId+'/unread-count')).unread,1,'A newly arriving event stays unread after the previous read-all');
 const after=await call('/api/notifications/customer/'+f.customer.customerId);
 assert.equal(after.notifications.find(n=>n.id===rows[0].id).isRead,true);
 await call('/api/notifications/customer/'+f.customer.customerId+'/read-all',{method:'PUT',body:{}});
 assert.equal((await call('/api/notifications/customer/'+f.customer.customerId+'/unread-count')).unread,0);
 console.log('PASS late notification remains unread without reopening already-read rows');
 await call('/api/notifications/customer/1',{status:403});console.log('SUCCESS: Native event replay is idempotent; notification history, read state and customer ownership verified.');}
main().catch(e=>{console.error('FAIL '+e.message);process.exitCode=1});

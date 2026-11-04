import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const audit = JSON.parse(fs.readFileSync(new URL('./catalog-review.json', import.meta.url), 'utf8'));
async function scenario(run) {
  const products = audit.products.map(p => ({ id:p.id,name:p.name,brand:p.brand,category:p.category,imageUrl:p.imageUrl,storefrontHidden:p.storefrontHidden,price:199,stockQuantity:45 }));
  const original = structuredClone(products);
  let writes=0,failImages=false; const events=[];
  const server = http.createServer(async (req,res) => {
    assert.equal(req.headers.authorization,'Bearer test-only');
    res.setHeader('X-ShopEase-Backend','product-service'); res.setHeader('Content-Type','application/json');
    let text=''; for await(const chunk of req) text+=chunk;
    const body=text?JSON.parse(text):null;
    if(req.method==='GET') { res.end(JSON.stringify(products));return; }
    writes++;
    events.push({route:req.url,body});
    if(req.url.endsWith('/images')) {
      if(failImages) {res.writeHead(500);res.end('{}');return;}
      let changed=0; for(const [id,url] of Object.entries(body)) {const p=products.find(p=>p.id===Number(id));p.imageUrl=url;changed++;}
      res.end(JSON.stringify({updated:changed,unchanged:0,unmatched:0}));return;
    }
    const id=Number(req.url.match(/products\/(\d+)\/visibility$/)[1]);const p=products.find(p=>p.id===id);p.storefrontHidden=body.hidden;res.end(JSON.stringify(p));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'shopease-image-audit-'));const journal=path.join(dir,'journal.json');
  async function cli(args=[]) {
    const child=spawn(process.execPath,[fileURLToPath(new URL('./catalog-cleanup.mjs',import.meta.url)),...args],{env:{...process.env,API_URL:`http://127.0.0.1:${server.address().port}/api`,ADMIN_TOKEN:'test-only'},windowsHide:true});
    let output='';for(const stream of [child.stdout,child.stderr])stream.on('data',b=>output+=b.toString());
    const code=await new Promise(resolve=>child.on('close',resolve));return {code,output};
  }
  try {await run({products,original,journal,cli,events,get writes(){return writes;},set failImages(v){failImages=v;}});}finally{await new Promise(resolve=>server.close(resolve));fs.rmSync(journal,{force:true});fs.rmSync(journal+'.plan',{force:true});fs.rmdirSync(dir);}
}

test('dry run makes no writes and apply/rollback preserves every record and financial field',()=>scenario(async s=>{
  assert.equal((await s.cli()).code,0);assert.equal(s.writes,0);
  let r=await s.cli(['--apply','--journal',s.journal]);assert.equal(r.code,0,r.output);
  assert.equal(s.products.filter(p=>!p.storefrontHidden).length,audit.approved);
  assert(s.products.filter(p=>p.storefrontHidden).every(p=>p.imageUrl===null));
  for(const p of s.products){assert.equal(p.price,199);assert.equal(p.stockQuantity,45);}
  r=await s.cli(['--rollback','--journal',s.journal]);assert.equal(r.code,0,r.output);assert.deepEqual(s.products,s.original);
}));
test('a stale identity aborts the complete operation before its first write',()=>scenario(async s=>{
  s.products[0].name='Later independent edit';const r=await s.cli(['--apply','--journal',s.journal]);assert.notEqual(r.code,0);assert.equal(s.writes,0);
}));
test('interrupted cleanup can be rolled back, while an independent later image edit is protected',()=>scenario(async s=>{
  s.failImages=true;let r=await s.cli(['--apply','--journal',s.journal]);assert.notEqual(r.code,0);assert.equal(JSON.parse(fs.readFileSync(s.journal)).status,'hidden');
  s.products[0].imageUrl='/independent-edit.webp';r=await s.cli(['--rollback','--journal',s.journal]);assert.notEqual(r.code,0);
  s.products[0].imageUrl=s.original[0].imageUrl;s.failImages=false;r=await s.cli(['--rollback','--journal',s.journal]);assert.equal(r.code,0,r.output);assert.deepEqual(s.products,s.original);
}));

function recoveryPlan(s, verified=true) {
  const p=s.products[0]; p.storefrontHidden=true; p.imageUrl=null;
  const row={...p,photo:'/catalog-verified/recovered.webp',hidden:false,identityVerified:verified,
    commercialUse:verified,attributionVerified:verified,source:'https://example.invalid/source',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'};
  fs.writeFileSync(s.journal+'.plan',JSON.stringify({operation:'tested-recovery',approved:1,hidden:0,products:[row]}));
  return structuredClone(s.products);
}
test('licensed recovery publishes the image before visibility and can restore the original hidden state',()=>scenario(async s=>{
  const before=recoveryPlan(s);
  let r=await s.cli(['--plan',s.journal+'.plan','--apply','--journal',s.journal]);assert.equal(r.code,0,r.output);
  assert.equal(s.products[0].storefrontHidden,false);assert.equal(s.products[0].imageUrl,'/catalog-verified/recovered.webp');
  assert(s.events[0].route.endsWith('/images'));assert(s.events[1].route.endsWith('/visibility'));assert.equal(s.events[1].body.hidden,false);
  assert.equal(JSON.parse(fs.readFileSync(s.journal)).operation,'tested-recovery');
  r=await s.cli(['--rollback','--journal',s.journal]);assert.equal(r.code,0,r.output);assert.deepEqual(s.products,before);
}));
test('a failed recovery image update never publishes the product',()=>scenario(async s=>{
  recoveryPlan(s);s.failImages=true;const r=await s.cli(['--plan',s.journal+'.plan','--apply','--journal',s.journal]);
  assert.notEqual(r.code,0);assert.equal(s.products[0].storefrontHidden,true);assert.equal(s.products[0].imageUrl,null);
  assert(s.events.every(e=>!e.route.endsWith('/visibility')));
}));
test('recovery without verified identity, commercial permission and attribution makes no writes',()=>scenario(async s=>{
  recoveryPlan(s,false);const r=await s.cli(['--plan',s.journal+'.plan','--apply','--journal',s.journal]);assert.notEqual(r.code,0);assert.equal(s.writes,0);
}));

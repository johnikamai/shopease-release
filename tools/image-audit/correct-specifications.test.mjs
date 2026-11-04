import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

async function scenario(run) {
  const original = {id:1193,version:1,name:'iPhone 5s',brand:'Apple',category:'Electronics',specifications:'Generated dimensions',description:'Original description',price:16599,stockQuantity:25,storefrontHidden:true,imageUrl:null};
  const product = structuredClone(original);
  let writes = 0;
  const server = http.createServer(async (req,res) => {
    res.setHeader('X-ShopEase-Backend','product-service');res.setHeader('Content-Type','application/json');
    if(req.method === 'GET') {res.end(JSON.stringify([product]));return;}
    let raw='';for await(const c of req) raw+=c;const body=JSON.parse(raw);
    assert.equal(body.expectedVersion,product.version);assert.equal(body.expectedSpecifications,product.specifications);
    const keys=['expectedName','expectedSpecifications','expectedVersion','source','specifications'];
    if(Object.hasOwn(body,'description')){keys.push('description','expectedDescription');assert.equal(body.expectedDescription,product.description);product.description=body.description;}
    assert.deepEqual(Object.keys(body).sort(),keys.sort());
    writes++;product.specifications=body.specifications;product.version++;res.end(JSON.stringify(product));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'shopease-spec-review-')),plan=path.join(dir,'plan.json'),journal=path.join(dir,'journal.json');
  fs.writeFileSync(plan,JSON.stringify({products:[{id:1193,name:original.name,brand:original.brand,category:original.category,beforeSpecifications:original.specifications,specifications:'Height: 123.8 mm | Width: 58.6 mm | Depth: 7.6 mm',source:'https://support.apple.com/en-ie/111973'}]}));
  async function cli(args=[]) {
    const child=spawn(process.execPath,[fileURLToPath(new URL('./correct-specifications.mjs',import.meta.url)),'--plan',plan,...args],{env:{...process.env,ADMIN_TOKEN:'test-only',API_URL:`http://127.0.0.1:${server.address().port}/api`},windowsHide:true});
    let output='';for(const s of [child.stdout,child.stderr])s.on('data',b=>output+=b);
    return {code:await new Promise(resolve=>child.on('close',resolve)),output};
  }
  try {await run({product,original,cli,journal,plan,get writes(){return writes;}});}
  finally {await new Promise(resolve=>server.close(resolve));for(const name of fs.readdirSync(dir))fs.unlinkSync(path.join(dir,name));fs.rmdirSync(dir);}
}
test('corrections default to dry-run; apply and rollback preserve financial fields and visibility',()=>scenario(async s=>{
  assert.equal((await s.cli()).code,0);assert.equal(s.writes,0);
  let r=await s.cli(['--apply','--journal',s.journal]);assert.equal(r.code,0,r.output);
  assert.equal(s.product.price,s.original.price);assert.equal(s.product.stockQuantity,s.original.stockQuantity);assert(s.product.storefrontHidden);
  assert.equal(JSON.parse(fs.readFileSync(s.journal)).products[0].beforeSpecifications,s.original.specifications);
  r=await s.cli(['--rollback','--journal',s.journal]);assert.equal(r.code,0,r.output);
  assert.deepEqual({...s.product,version:1},s.original);
}));
test('a stale specification aborts before the first mutation',()=>scenario(async s=>{
  s.product.specifications='Independent correction';const r=await s.cli(['--apply','--journal',s.journal]);assert.notEqual(r.code,0);assert.equal(s.writes,0);assert(!fs.existsSync(s.journal));
}));
test('rollback protects an independent later specification edit',()=>scenario(async s=>{
  assert.equal((await s.cli(['--apply','--journal',s.journal])).code,0);
  s.product.specifications='Later edit';const r=await s.cli(['--rollback','--journal',s.journal]);assert.notEqual(r.code,0);assert.equal(s.writes,1);assert.equal(s.product.specifications,'Later edit');
}));
test('rollback accepts an interrupted journal whose product was never changed',()=>scenario(async s=>{
  assert.equal((await s.cli(['--apply','--journal',s.journal])).code,0);
  s.product.specifications=s.original.specifications;
  const journal=JSON.parse(fs.readFileSync(s.journal));journal.status='apply-started';journal.completedIds=[];
  fs.writeFileSync(s.journal,JSON.stringify(journal));
  const r=await s.cli(['--rollback','--journal',s.journal]);assert.equal(r.code,0,r.output);
  assert.equal(s.writes,1);assert.equal(s.product.specifications,s.original.specifications);
}));

function addDescription(s){const plan=JSON.parse(fs.readFileSync(s.plan));Object.assign(plan.products[0],{beforeDescription:s.original.description,description:'Verified description'});fs.writeFileSync(s.plan,JSON.stringify(plan));}
test('description corrections are journaled and reversible with prices, stock and identity unchanged',()=>scenario(async s=>{
  addDescription(s);let r=await s.cli(['--apply','--journal',s.journal]);assert.equal(r.code,0,r.output);assert.equal(s.product.description,'Verified description');
  r=await s.cli(['--rollback','--journal',s.journal]);assert.equal(r.code,0,r.output);assert.deepEqual({...s.product,version:1},s.original);
}));
test('stale description preconditions stop the entire plan without writes',()=>scenario(async s=>{
  addDescription(s);s.product.description='Independent edit';const r=await s.cli(['--apply','--journal',s.journal]);assert.notEqual(r.code,0);assert.equal(s.writes,0);
}));
test('description rollback protects a later independent edit',()=>scenario(async s=>{
  addDescription(s);assert.equal((await s.cli(['--apply','--journal',s.journal])).code,0);s.product.description='Later edit';
  const r=await s.cli(['--rollback','--journal',s.journal]);assert.notEqual(r.code,0);assert.equal(s.writes,1);assert.equal(s.product.description,'Later edit');
}));

// Read the accepted release catalog through the isolated Gateway. No supplier/AI claims.
const env=require('./test-environment.cjs')();
const assert=require('node:assert/strict'),fs=require('node:fs');
const fixtures=JSON.parse(fs.readFileSync(env.fixtures));
const results=[];
async function call(path,owner,body){
 const response=await fetch(env.base+'/api'+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',Authorization:'Bearer '+fixtures.customer.token},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(30000)});
 assert([200,204].includes(response.status),`${path}: ${response.status}`);
 assert.equal(response.headers.get('x-shopease-backend'),owner);
 return response.status===204?null:response.json();
}
function pass(name,evidence){results.push({name,evidence});console.log('PASS '+name);}
(async()=>{
 const catalog=await call('/products/catalog','product-service');assert.equal(catalog.length,15);
 const ids=new Set(catalog.map(p=>p.id));
 const chat=await call('/assistant/chat','recommendation-service',{message:'Samsung phone under 80000',history:[]});
 assert(chat.reply&&chat.products.every(p=>ids.has(p.id)));assert.equal(chat.source,'rules');pass('Assistant',chat.source);
 const search=await call('/products/search?q=samung%20galxy%20s24','product-service');assert(search.results.some(p=>p.id===1039));pass('Typo search','1039 matched');
 const summary=await call('/reviews/product/1039/ai-summary','product-service');assert.equal(summary.reviewCount,6);assert(summary.summary&&Array.isArray(summary.aspects));pass('Review digest',summary);
 const gifts=await call('/gift-finder/suggest','recommendation-service',{occasion:'birthday',relationship:'friend',ageYears:25,interests:['technology'],budgetMin:0,budgetMax:200000});assert(gifts.suggestions.length>0);assert(gifts.suggestions.every(p=>ids.has(p.id)&&p.price>=0&&p.price<=200000));pass('Gift finder',gifts);
 const history=await call('/products/1200/price-history','product-service');assert(Array.isArray(history));pass('Price history',{recordedPoints:history.length});
 const compatibility=await call('/compatibility?productA=1039&productB=1040','product-service');assert.equal(compatibility.assessment,'UNKNOWN');assert.match(compatibility.verdict,/Cannot determine/);pass('Compatibility',compatibility);
 const quote=await call('/orders/quote','order-service',{customerId:fixtures.customer.customerId,paymentMethod:'CASH',shippingAddress:'Isolated release check',items:[{productId:1200,quantity:1}]});assert(quote.total>quote.subtotal);pass('Budget final total',{subtotal:quote.subtotal,total:quote.total});
 const coupon=await call('/coupons/recommend?subtotal='+quote.subtotal,'payment-service');pass('Coupon availability',coupon||'No eligible coupon');
 const recommendations=await call('/recommendations/personalized?limit=24','recommendation-service');assert(recommendations.every(p=>ids.has(p.id)));pass('Personalized recommendations',{count:recommendations.length});
 const answer=await call('/products/1200/ask','product-service',{question:'What warranty is verified?'});assert.equal(answer.source,'rules');pass('Product Q&A',answer);
 const {buildProductBundle}=await import('../../frontend/src/utils/bundleEngine.js');
 const {generateComparisonVerdict}=await import('../../frontend/src/utils/comparisonVerdict.js');
 const bundle=buildProductBundle(catalog.find(p=>p.id===1039),catalog);assert.equal(bundle,null);pass('Bundle scope','No verified matching accessory; no unrelated fallback');
 const comparison=generateComparisonVerdict([1039,1040].map(id=>catalog.find(p=>p.id===id)));assert(comparison?.summary);pass('Comparison and verdict',comparison.summary);
 const wishlist=await call('/wishlist/customer/'+fixtures.customer.customerId,'order-service');assert(Array.isArray(wishlist));pass('Wishlist',{count:wishlist.length,alerts:'Stateful threshold and restock suites checked separately'});
 fs.writeFileSync(require('node:path').join(env.directory,'smart-readiness.json'),JSON.stringify({passed:results,failed:[],visualSearch:'Browser file upload checked separately; pixel similarity, not object recognition'},null,2));
 console.log('SUCCESS '+results.length+' smart readiness groups; browser image retrieval and comparison checked separately.');
})().catch(error=>{console.error('FAIL '+error.message);process.exitCode=1;});

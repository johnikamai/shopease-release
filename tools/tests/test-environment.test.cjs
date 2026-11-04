const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const environment=require('./test-environment.cjs');
const keys=['API_URL','TEST_STATE_DIRECTORY','SHOPEASE_ISOLATED_TESTS','DB_PORT','DB_HOST','TEST_DISCOVERY_URL','TEST_PRODUCT_URL','TEST_PAYMENT_URL','TEST_NOTIFICATION_URL'];
function setup(values,fn){const original=Object.fromEntries(keys.map(k=>[k,process.env[k]]));try{for(const k of keys)delete process.env[k];Object.assign(process.env,values);fn();}finally{for(const k of keys){if(original[k]===undefined)delete process.env[k];else process.env[k]=original[k];}}}
const isolated={API_URL:'http://localhost:9080',TEST_STATE_DIRECTORY:path.resolve('.local/test-rehearsal/state'),SHOPEASE_ISOLATED_TESTS:'1',DB_PORT:'33306'};
test('stateful acceptance refuses the preserved stack by default',()=>setup({},()=>assert.throws(()=>environment(),/isolated rehearsal/)));
test('a claimed rehearsal cannot use the live Gateway or database ports',()=>{for(const values of [{API_URL:'http://localhost:8080'},{DB_PORT:'3306'}])setup({...isolated,...values},()=>assert.throws(()=>environment()));});
test('stateful acceptance rejects external hosts and shared fixture storage',()=>{for(const values of [{API_URL:'https://example.com:9080'},{DB_HOST:'example.com'},{TEST_PAYMENT_URL:'https://example.com:9084'},{TEST_NOTIFICATION_URL:'http://localhost:8085'},{TEST_STATE_DIRECTORY:path.resolve('.local')}])setup({...isolated,...values},()=>assert.throws(()=>environment()));});
test('an explicit isolated rehearsal gets separate targets and fixture paths',()=>setup(isolated,()=>{const e=environment();assert.equal(e.base,isolated.API_URL);assert.equal(e.fixtures,path.join(isolated.TEST_STATE_DIRECTORY,'auth-phase-fixtures.json'));assert.notEqual(e.fixtures,path.resolve('.local/auth-phase-fixtures.json'));}));

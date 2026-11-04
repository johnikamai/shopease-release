// Stateful acceptance is permitted only against an explicitly isolated local stack.
const assert = require('node:assert/strict');
const path = require('node:path');
module.exports = function testEnvironment({readOnly=false}={}) {
  const base=(process.env.API_URL || 'http://localhost:8080').replace(/\/$/,'');
  const url=new URL(base);
  const directory=path.resolve(process.env.TEST_STATE_DIRECTORY || '.local');
  const targets={discovery:process.env.TEST_DISCOVERY_URL || 'http://localhost:9761',
    product:process.env.TEST_PRODUCT_URL || 'http://localhost:9082',
    payment:process.env.TEST_PAYMENT_URL || 'http://localhost:9084',
    notification:process.env.TEST_NOTIFICATION_URL || 'http://localhost:9085'};
  if(!readOnly){
    assert.equal(process.env.SHOPEASE_ISOLATED_TESTS,'1','Stateful tests require the isolated rehearsal; do not run against the preserved database.');
    assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname),'Stateful acceptance must stay on loopback.');
    assert.equal(url.port,'9080','Use the separate rehearsal Gateway on 9080, never the existing Gateway.');
    const privateRoot=path.resolve('.local')+path.sep;
    assert(directory.startsWith(privateRoot)&&directory!==path.resolve('.local'),'Use a separate private test-state directory.');
    assert.equal(process.env.DB_PORT,'33306','Fixture SQL must target the separate rehearsal MySQL instance.');
    assert(['localhost','127.0.0.1','::1'].includes(process.env.DB_HOST||'127.0.0.1'),'Fixture SQL must stay on loopback.');
    for(const [name,port] of Object.entries({discovery:'9761',product:'9082',payment:'9084',notification:'9085'})){
      const target=new URL(targets[name]);
      assert(['localhost','127.0.0.1','[::1]'].includes(target.hostname)&&target.port===port,`${name} must use its separate loopback rehearsal port.`);
    }
  }
  return {base,directory,fixtures:path.join(directory,'auth-phase-fixtures.json'),settings:path.join(directory,'application.properties'),
    ...targets};
};

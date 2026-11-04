import test from 'node:test';
import assert from 'node:assert/strict';
import keepalive from '../netlify/functions/keepalive.mjs';

test('fallback hosting never contacts an old backend and reports Gateway failures honestly', async () => {
  const original=process.env.GATEWAY_HEALTH_URL;
  const originalFetch=globalThis.fetch;
  const requests=[];
  try {
    globalThis.fetch=async url=>{requests.push(url);return new Response('',{status:503});};
    delete process.env.GATEWAY_HEALTH_URL;
    assert.equal((await keepalive()).status,204);assert.equal(requests.length,0);
    for(const value of ['http://old-backend/health','https://localhost/actuator/health','https://old.example:8087/actuator/health']) {
      process.env.GATEWAY_HEALTH_URL=value;assert.equal((await keepalive()).status,503);
    }
    assert.equal(requests.length,0);
    process.env.GATEWAY_HEALTH_URL='https://gateway.example.com/actuator/health';
    assert.equal((await keepalive()).status,503);assert.deepEqual(requests,['https://gateway.example.com/actuator/health']);
  } finally {
    globalThis.fetch=originalFetch;
    if(original===undefined)delete process.env.GATEWAY_HEALTH_URL;else process.env.GATEWAY_HEALTH_URL=original;
  }
});

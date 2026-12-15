// The real Pages handler against an isolated in-memory KV. No Cloudflare credentials needed.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

(async () => {
  const source = readFileSync('functions/api/[name].js','utf8');
  const { onRequest } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  const kv = new Map();
  let fail;
  const env = { STORE: {
    get: async (key, type) => type === 'json' ? JSON.parse(kv.get(key) ?? 'null') : kv.get(key),
    put: async (key, value) => kv.set(key, value),
    delete: async key => {
      if (fail && key.endsWith(':review')) throw Error('interrupted');
      kv.delete(key);
    },
  }};
  const api = async (code, method, name, body) => {
    const request = new Request('https://example.test/api/' + name, {
      method, headers:{'X-Family-Code':encodeURIComponent(code)}, body:JSON.stringify(body)
    });
    return onRequest({ request, env, params:{name} });
  };
  const a = 'family-test-alpha', b = 'family-test-beta';
  for (const code of [a,b]) {
    assert.equal((await api(code,'POST','family',{code,name:code})).status,200);
    for (const key of ['profiles','review','history']) {
      const value = key === 'history' ? [{id:code}] : {name:code};
      assert.equal((await api(code,'PUT',key,value)).status,200);
    }
  }
  const other = [...kv].filter(([,v]) => v.includes(b));
  assert.equal((await api(a,'DELETE','family',{code:b})).status,403);
  assert.equal((await api(a,'GET','history')).status,200);
  fail=true;
  assert.equal((await api(a,'DELETE','family',{code:a})).status,503);
  assert.equal((await api(a,'POST','history',{id:'stale'})).status,410);
  fail=false;
  assert.equal((await api(a,'DELETE','family',{code:a})).status,200);
  assert.equal((await api(a,'DELETE','family',{code:a})).status,200);
  assert.equal((await api(a,'POST','family',{code:a})).status,409);
  assert.equal((await api(a,'GET','family')).status,410);
  assert.equal((await api(a,'PUT','profiles',{name:'old'})).status,410);
  assert.ok(![...kv.values()].some(v => v.includes(a)));
  assert.equal(other.length,4);
  for (const [k,v] of other) assert.equal(kv.get(k),v);
  console.log('Family deletion, interruption, retry, isolation and code reuse checks passed');
})();

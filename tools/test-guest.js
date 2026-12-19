// Isolated checks for guest sessions, saving a guest game once, and family codes.
// Fake localStorage and fetch: nothing touches data/, the network or a real browser store.
// Run: node tools/test-guest.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert/strict');

const root = path.join(__dirname, '..');
const src = (f) => fs.readFileSync(path.join(root, f), 'utf8');

function makeStorage(initial = {}, { offline = false } = {}) {
  const store = new Map(Object.entries(initial));
  const requests = [];
  const server = { history: [], profiles: {}, review: {} };
  const ctx = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
    window: { addEventListener() {} },
    AbortController, setTimeout, clearTimeout, encodeURIComponent, TextEncoder,
    fetch: async (url, opts) => {
      const name = url.replace('api/', '');
      requests.push(`${opts.method} ${name}`);
      if (offline) throw new TypeError('offline');
      const body = opts.body ? JSON.parse(opts.body) : undefined;
      if (name === 'config') return { ok: true, status: 200, json: async () => ({ multiFamily: true }) };
      if (name === 'family') return { ok: true, status: 200, json: async () => ({ name: 'Palms' }) };
      if (opts.method === 'POST' && name === 'history') {
        if (!server.history.some((g) => g.id === body.id)) server.history.push(body);
      } else if (opts.method === 'PUT') server[name] = body;
      return { ok: true, status: 200, json: async () => server[name] };
    },
  };
  vm.createContext(ctx);
  vm.runInContext(`${src('js/storage.js')}; this.Storage = Storage;`, ctx);
  return { Storage: ctx.Storage, store, requests, server };
}

(async () => {
  // Guest: profiles, history and review never leave the browser, and live in their own namespace.
  {
    const { Storage, store, requests } = makeStorage({ 'imanstars.history': '[{"id":"household"}]' });
    Storage.startGuest();
    assert.equal(Storage.guest, true);
    assert.equal(Storage.family, null);
    await Storage.save('profiles', { players: [{ name: 'Little Star' }] });
    await Storage.save('review', { flags: {} });
    const h = await Storage.addGame({ id: 'g1', players: [] });
    assert.equal(h.length, 1, 'guest history does not include the household games');
    assert.equal((await Storage.load('history', [])).length, 1);
    assert.equal(await Storage.sync(), true);
    assert.equal(Storage.pendingCount, 0);
    assert.deepEqual(requests, [], `guest made requests: ${requests}`);
    assert.equal(JSON.parse(store.get('imanstars.history'))[0].id, 'household', 'household untouched');
    assert.ok(store.get('imanstars.guest.profiles'));
    assert.equal(store.get('imanstars.session'), '"guest"');
    // Reload: a fresh Storage on the same browser is still a guest.
    const again = makeStorage(Object.fromEntries(store));
    assert.equal(again.Storage.guest, true);
    assert.equal(again.Storage.guestData('history', []).length, 1);
  }

  // Guest saved into a family: same game id, sent once, guest data kept separate until cleared.
  {
    const { Storage, store, server, requests } = makeStorage();
    Storage.startGuest();
    await Storage.addGame({ id: 'g1', players: [{ name: 'A' }] });
    const game = Storage.guestData('history', [])[0];
    Storage.useFamily({ code: 'abc-def-ghj', name: 'Palms' });
    assert.equal(Storage.guest, false);
    assert.equal(store.has('imanstars.session'), false);
    await Storage.addGame(game);
    await Storage.addGame(game); // retry
    assert.equal(server.history.length, 1);
    assert.equal(server.history[0].id, 'g1');
    assert.equal(JSON.parse(store.get('imanstars.history')).length, 1);
    assert.ok(requests.every((r) => r.endsWith('history')));
    Storage.clearGuest();
    assert.equal(store.has('imanstars.guest.history'), false);
    assert.ok(store.has('imanstars.history'), 'clearing guests keeps the family copy');
  }

  // Offline interruption: the carried game waits in the family queue and is sent once on reconnect.
  {
    const s = makeStorage({}, { offline: true });
    s.Storage.useFamily({ code: 'abc-def-ghj', name: 'Palms' });
    await s.Storage.addGame({ id: 'g2', players: [] });
    assert.equal(s.Storage.pendingCount, 1);
    const on = makeStorage(Object.fromEntries(s.store));
    assert.equal(await on.Storage.sync(), true);
    await on.Storage.sync();
    assert.equal(on.server.history.length, 1);
    assert.equal(on.Storage.pendingCount, 0);
  }

  // Family codes: client, Pages function and deploy normalisation agree; suggestions are strong.
  {
    const ctx = { crypto: globalThis.crypto };
    vm.createContext(ctx);
    const game = src('js/game.js');
    const grab = (re) => game.match(re)[0];
    vm.runInContext(`${grab(/function normCode[\s\S]*?\n}\n/)}${grab(/const NEW_CODE[\s\S]*?function codeProblem[\s\S]*?\n}\n/)}${grab(/const CODE_CHARS[\s\S]*?function suggestCode[\s\S]*?\n}\n/)}
      this.normCode = normCode; this.codeProblem = codeProblem; this.suggestCode = suggestCode; this.STRONG = STRONG_CODE;`, ctx);
    const fn = src('functions/api/[name].js');
    const server = vm.runInNewContext(`${fn.match(/function normalize[\s\S]*?\n}\n/)[0]}${fn.match(/const NEW_CODE[\s\S]*?function codeProblem[\s\S]*?\n}\n/)[0]}; ({ normalize, codeProblem })`);
    const { normalize } = server;
    assert.match(src('tools/deploy.js'), /\['normalize', 'codeProblem'\]/, 'deploy reuses the Pages normalize and code rules');

    // New family codes: 12+ normalized characters, not all digits, not one repeated character. Browser and server agree.
    const verdicts = {
      'Golden-Palm-47': '', 'نخلة ذهبية ٤٧٩': '', 'نخلة ذهبية ٤٧': 'short', 'k7m q2x-ABC': 'short', 'short-code': 'short', 'abc-def-ghi': 'short',
      '123456789012': 'weak', '١٢٣٤٥٦٧٨٩٠١٢': 'weak', 'aaaa-aaaa-aaaa': 'weak', 'ـــــــــــــــ': 'short', ['x'.repeat(61)]: 'short',
      'family-2015-xyz': '',
    };
    for (const [code, want] of Object.entries(verdicts)) {
      assert.equal(ctx.codeProblem(code), want, `browser: ${code}`);
      assert.equal(server.codeProblem(code), want, `server: ${code}`);
    }
    const examples = ['Golden-Palm-47', 'نخلة ذهبية ٤٧', 'نَخْلَةٌ-ذهبيّة 47', 'أسرة إبراهيم ۲۰۱۵', 'k7m q2x-ABC', ...Array.from({ length: 50 }, () => ctx.suggestCode())];
    for (const c of examples) assert.equal(ctx.normCode(c), normalize(c), c);
    assert.equal(ctx.normCode('نخلة ذهبية ٤٧'), ctx.normCode('نخله ذهبيه 47'));
    for (let i = 0; i < 200; i++) {
      const c = ctx.suggestCode();
      assert.match(c, /^([a-hjkmnp-z2-9]{3}-){5}[a-hjkmnp-z2-9]{3}$/);
      assert.equal(ctx.normCode(c).length, 18);
      assert.ok(18 * Math.log2(31) >= 80);
      assert.ok(ctx.normCode(c).length >= ctx.STRONG);
      assert.equal(ctx.codeProblem(c), '', `suggested codes are always accepted: ${c}`);
    }
  }

  // Public invitation carries only the clean site URL; the private one is behind a warning.
  {
    const actions = src('js/actions.js');
    assert.match(actions, /inviteFamily: \(\) => share\(t\('inviteText'\), siteLink\(\)\)/);
    assert.match(src('js/game.js'), /const siteLink = \(\) => `\$\{location\.origin\}\$\{location\.pathname\}`/);
    assert.match(actions, /shareJoin:[\s\S]*?confirm\(t\('addDeviceWarn'\)\)/);
    const i18n = src('js/i18n.js');
    assert.doesNotMatch(i18n, /inviteText: '[^']*\{(name|code)\}/);
    assert.doesNotMatch(i18n, /(shareJoinText|leaveConfirm): '[^']*\{code\}/);
  }

  console.log('test-guest: all checks passed');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

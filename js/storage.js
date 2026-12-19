// Offline-first saving. Everything is kept in this browser first, then synced to the server
// (server.js at home, or the cloud copy when hosted). If there's no connection, changes wait
// in the browser and are sent the next time the game is online.
// When hosted, every family has its own family code; it's sent with each request and picks their data.
const Storage = (() => {
  // Guests keep everything in their own device-only namespace and never talk to the server.
  // 'family', 'config' and 'session' are device-wide; everything else belongs to the session.
  const SHARED = ['family', 'config', 'session'];
  let guest = (() => {
    try {
      return localStorage.getItem('imanstars.session') === '"guest"';
    } catch {
      return false;
    }
  })();
  const KEY = (name) => (guest && !SHARED.includes(name) ? `imanstars.guest.${name}` : `imanstars.${name}`);
  const DATA = ['history', 'profiles', 'review', 'pending', 'pendingGames', 'game']; // 'game' = paused-game snapshot (resume.js)
  // Newest games kept, and the server's body cap in bytes. Keep MAX_GAMES, MAX_BODY and newest() in step with functions/api/[name].js.
  const MAX_GAMES = 500;
  const MAX_BODY = 5_000_000;
  function newest(history) {
    const kept = history.slice(-MAX_GAMES);
    const enc = new TextEncoder();
    const sizes = kept.map((g) => enc.encode(JSON.stringify(g) ?? 'null').length + 1); // +1: the comma or closing bracket
    let total = sizes.reduce((a, b) => a + b, 1);
    let drop = 0;
    while (kept.length - drop > 1 && total > MAX_BODY) total -= sizes[drop++];
    return kept.slice(drop);
  }
  // When browser storage is unavailable, keep this tab playable until it closes.
  const volatile = new Map();
  function drop(names) {
    for (const name of names) {
      try {
        volatile.delete(KEY(name));
        localStorage.removeItem(KEY(name));
      } catch {
        /* ignore */
      }
    }
  }
  let session = 0;
  let online = true;
  let needsFamily = false;
  let onChange = () => {};

  function local(name, fallback) {
    try {
      const raw = volatile.get(KEY(name)) ?? localStorage.getItem(KEY(name));
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveLocal(name, value) {
    const raw = JSON.stringify(value);
    try {
      localStorage.setItem(KEY(name), raw);
      volatile.delete(KEY(name));
    } catch {
      volatile.set(KEY(name), raw);
    }
  }

  // Stores whose whole value must be re-sent, plus finished games not yet sent.
  const pending = () => local('pending', {});
  const pendingGames = () => local('pendingGames', []);
  function setPending(name, on) {
    const p = pending();
    if (on) p[name] = true;
    else delete p[name];
    saveLocal('pending', p);
  }

  function setOnline(value) {
    if (online !== value) {
      online = value;
      onChange();
    }
  }

  async function request(method, name, body, lookupCode) {
    // Guest data never leaves the browser; only the config and family lookups may go out.
    if (guest && !['config', 'family'].includes(name) && !(method === 'GET' && lookupCode !== undefined)) throw new Error('guest');
    const epoch = session;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    const code = lookupCode ?? (guest || name === 'config' ? '' : local('family', null)?.code || '');
    try {
      const res = await fetch(`api/${name}`, {
        method,
        cache: 'no-store',
        signal: ctrl.signal,
        headers: {
          ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
          ...(code ? { 'X-Family-Code': encodeURIComponent(code) } : {}),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      if (session !== epoch) throw new Error('session changed');
      setOnline(true);
      if (res.status === 410 && !lookupCode) {
        session++;
        drop([...DATA,'family']);
        needsFamily = true;
        onChange();
        throw Object.assign(new Error('deleted'), {status:410});
      }
      if (res.status === 401) {
        needsFamily = true;
        throw new Error('401');
      }
      if (!res.ok) throw Object.assign(new Error(String(res.status)), { status: res.status, body: await res.json().catch(() => null) });
      if (name !== 'config') needsFamily = false;
      const value = await res.json();
      if (session !== epoch) throw new Error('session changed');
      return value;
    } catch (e) {
      if (session === epoch && !e.status && e.message !== '401') setOnline(false);
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  // Send anything that was saved while offline. Returns true when everything is up to date.
  async function sync() {
    if (guest || needsFamily) return true;
    try {
      const p = pending();
      if (p.history) {
        await request('PUT', 'history', local('history', []));
        saveLocal('pendingGames', []);
        setPending('history', false);
      }
      for (const game of pendingGames()) {
        await request('POST', 'history', game);
        saveLocal('pendingGames', pendingGames().filter((g) => g.id !== game.id));
      }
      for (const name of ['profiles', 'review']) {
        if (p[name]) {
          await request('PUT', name, local(name, null));
          setPending(name, false);
        }
      }
      onChange();
      return true;
    } catch {
      return false;
    }
  }

  window.addEventListener('online', () => sync());
  // A family switch in another tab changes the keys shared by this origin. Discard
  // this tab's in-memory game before any more actions can use the new credentials.
  window.addEventListener('storage', event => {
    if (['imanstars.family','imanstars.session'].includes(event.key) && event.oldValue !== event.newValue) {
      session++;
      S.game = null;
      location.reload();
    }
  });

  return {
    get temporary() { return volatile.size > 0; },
    get session() { return session; },
    get online() {
      return online;
    },
    get guest() {
      return guest;
    },
    get needsFamily() {
      return needsFamily;
    },
    get family() {
      return guest ? null : local('family', null);
    },
    get pendingCount() {
      if (guest) return 0;
      return Object.keys(pending()).length + pendingGames().length;
    },
    set onChange(fn) {
      onChange = fn;
    },
    sync,

    // Paused-game snapshot for this guest/household/family only; null removes it. Never sent to the server.
    gameSnapshot: () => local('game', null),
    saveGame(value) {
      if (value) saveLocal('game', value);
      else drop(['game']);
    },

    // Start (or continue) playing as guests on this device only.
    startGuest() {
      session++;
      guest = true;
      saveLocal('session', 'guest');
      needsFamily = false;
    },

    // Guest's own copy of a store, readable from any session (to carry a game into a family).
    guestData(name, fallback) {
      try {
        const key = `imanstars.guest.${name}`;
        const raw = volatile.get(key) ?? localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },

    // Forget everything guests did on this device.
    clearGuest() {
      const was = guest;
      guest = true;
      drop(DATA);
      guest = was;
    },

    // Back to the household or family this device had before (guest data stays until cleared).
    endGuest() {
      session++;
      guest = false;
      drop(['session']);
    },

    // Hosted (many families) or at home (one family)? Remembered for when we're offline.
    async config() {
      try {
        const cfg = await request('GET', 'config');
        saveLocal('config', cfg);
        return cfg;
      } catch {
        return local('config', { multiFamily: true });
      }
    },

    // Returns 'ok', or why it failed: 'taken', 'short', 'weak', 'slow', 'offline'.
    async createFamily(code, name) {
      try {
        await request('POST', 'family', { code, name });
        this.useFamily({ code, name });
        return 'ok';
      } catch (e) {
        return e.body?.error || (e.status ? 'error' : 'offline');
      }
    },

    // Looks a code up without switching to it. Returns { name }, or 'notfound' / 'slow' / 'offline'.
    async findFamily(code) {
      try {
        const meta = await request('GET', 'family', undefined, code);
        return { name: meta.name || '' };
      } catch (e) {
        return e.message === '401' || e.status === 410 ? 'notfound' : e.status === 429 ? 'slow' : 'offline';
      } finally {
        needsFamily = false;
      }
    },

    // Read the destination before switching. An interrupted lookup must never look
    // like an empty family and cause the guest roster to replace existing profiles.
    async destination(code) {
      const data = {};
      try {
        await Promise.all(['profiles','history','review'].map(async key => {
          data[key] = await request('GET', key, undefined, code);
        }));
        if (!data.profiles || !Array.isArray(data.history) || !data.review) return null;
        return data;
      } catch {
        return null;
      } finally {
        needsFamily = false;
      }
    },

    cacheDestination(data) {
      for (const key of ['profiles','history','review']) saveLocal(key, data[key]);
    },

    // Switch this device to a family. What was cached for another family is dropped.
    useFamily(family) {
      this.endGuest();
      if (local('family', null)?.code !== family.code) drop(DATA);
      saveLocal('family', family);
      needsFamily = false;
    },

    async deleteFamily(code) {
      if (guest || !local('family',null)?.code) return false;
      try {
        const result = await request('DELETE', 'family', { code });
        if (!result.deleted) return false;
        this.leaveFamily();
        return true;
      } catch {
        return false;
      }
    },

    leaveFamily() {
      this.useFamily({ code: '' });
      drop(['family']);
    },

    // Server copy wins unless this browser has unsent changes.
    async load(name, fallback) {
      const epoch = session;
      await sync();
      if (session !== epoch || needsFamily) return fallback;
      if (guest) return local(name, fallback);
      if (!pending()[name] && !(name === 'history' && pendingGames().length)) {
        try {
          const value = await request('GET', name);
          saveLocal(name, value);
          return value;
        } catch {
          /* offline — use the copy in this browser */
        }
      }
      return local(name, fallback);
    },

    async save(name, value) {
      const epoch = session;
      saveLocal(name, value);
      try {
        await request('PUT', name, value);
        setPending(name, false);
      } catch {
        if (!guest && session === epoch) setPending(name, true);
      }
      onChange();
      return value;
    },

    async addGame(game) {
      const epoch = session;
      // A game keeps its id when carried from guest play into a family, so it's only ever saved once.
      const record = { id: Date.now().toString(36), date: new Date().toISOString(), ...game };
      const old = local('history', []);
      if (old.some((g) => g.id === record.id)) return old;
      const history = newest([...old, record]);
      saveLocal('history', history);
      try {
        if (pending().history) throw new Error('history must be re-sent first');
        await request('POST', 'history', record);
      } catch {
        if (!guest && session === epoch && !pending().history) saveLocal('pendingGames', [...pendingGames(), record]);
      }
      onChange();
      return history;
    },

    // Replace the whole list (used by "clear history" and "restore backup").
    async setHistory(all) {
      const list = newest(all);
      const epoch = session;
      saveLocal('history', list);
      saveLocal('pendingGames', []);
      try {
        await request('PUT', 'history', list);
        setPending('history', false);
      } catch {
        if (!guest && session === epoch) setPending('history', true);
      }
      onChange();
      return list;
    },
  };
})();

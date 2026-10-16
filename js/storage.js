// Offline-first saving. Everything is kept in this browser first, then synced to the server
// (server.js at home, or the cloud copy when hosted). If there's no connection, changes wait
// in the browser and are sent the next time the game is online.
// When hosted, every family has its own family code; it's sent with each request and picks their data.
const Storage = (() => {
  const KEY = (name) => `imanstars.${name}`;
  let online = true;
  let needsFamily = false;
  let onChange = () => {};

  function local(name, fallback) {
    try {
      const raw = localStorage.getItem(KEY(name));
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveLocal(name, value) {
    try {
      localStorage.setItem(KEY(name), JSON.stringify(value));
    } catch {
      /* private window or storage blocked — ignore */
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

  async function request(method, name, body) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    const code = local('family', null)?.code || '';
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
      setOnline(true);
      if (res.status === 401) {
        needsFamily = true;
        throw new Error('401');
      }
      if (!res.ok) throw Object.assign(new Error(String(res.status)), { status: res.status, body: await res.json().catch(() => null) });
      if (name !== 'config') needsFamily = false;
      return await res.json();
    } catch (e) {
      if (!e.status && e.message !== '401') setOnline(false);
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  // Send anything that was saved while offline. Returns true when everything is up to date.
  async function sync() {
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

  return {
    get online() {
      return online;
    },
    get needsFamily() {
      return needsFamily;
    },
    get family() {
      return local('family', null);
    },
    get pendingCount() {
      return Object.keys(pending()).length + pendingGames().length;
    },
    set onChange(fn) {
      onChange = fn;
    },
    sync,

    // Hosted (many families) or at home (one family)? Remembered for when we're offline.
    async config() {
      try {
        const cfg = await request('GET', 'config');
        saveLocal('config', cfg);
        return cfg;
      } catch {
        return local('config', { multiFamily: false });
      }
    },

    // Returns 'ok', or why it failed: 'taken', 'short', 'slow', 'offline'.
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
      const saved = local('family', null);
      saveLocal('family', { code });
      try {
        const meta = await request('GET', 'family');
        return { name: meta.name || '' };
      } catch (e) {
        return e.message === '401' ? 'notfound' : e.status === 429 ? 'slow' : 'offline';
      } finally {
        saveLocal('family', saved);
        needsFamily = false;
      }
    },

    // Switch this device to a family. What was cached for another family is dropped.
    useFamily(family) {
      if (local('family', null)?.code !== family.code) {
        for (const name of ['history', 'profiles', 'review', 'pending', 'pendingGames']) {
          try {
            localStorage.removeItem(KEY(name));
          } catch {
            /* ignore */
          }
        }
      }
      saveLocal('family', family);
      needsFamily = false;
    },

    leaveFamily() {
      this.useFamily({ code: '' });
      try {
        localStorage.removeItem(KEY('family'));
      } catch {
        /* ignore */
      }
    },

    // Server copy wins unless this browser has unsent changes.
    async load(name, fallback) {
      await sync();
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
      saveLocal(name, value);
      try {
        await request('PUT', name, value);
        setPending(name, false);
      } catch {
        setPending(name, true);
      }
      onChange();
      return value;
    },

    async addGame(game) {
      const record = { ...game, id: Date.now().toString(36), date: new Date().toISOString() };
      const history = [...local('history', []), record];
      saveLocal('history', history);
      try {
        if (pending().history) throw new Error('history must be re-sent first');
        await request('POST', 'history', record);
      } catch {
        if (!pending().history) saveLocal('pendingGames', [...pendingGames(), record]);
      }
      onChange();
      return history;
    },

    // Replace the whole list (used by "clear history" and "restore backup").
    async setHistory(list) {
      saveLocal('history', list);
      saveLocal('pendingGames', []);
      try {
        await request('PUT', 'history', list);
        setPending('history', false);
      } catch {
        setPending('history', true);
      }
      onChange();
      return list;
    },
  };
})();

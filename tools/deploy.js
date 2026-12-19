// One-command hosting on Cloudflare Pages (free): node tools/deploy.js
// First run: logs you in, creates the storage and the project, and can bring the games already
// played at home (data/) online as your family. Later runs just publish updates.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const os = require('os');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const PROJECT = process.env.PAGES_PROJECT || 'iman-stars';
const STATE_FILE = path.join(ROOT, '.deploy-state.json');
const TOML = path.join(ROOT, 'wrangler.toml'); // written once the storage exists
const WRANGLER = 'npx --yes wrangler@4';

const fnSource = fs.readFileSync(path.join(ROOT, 'functions', 'api', '[name].js'), 'utf8');
const { normalize, codeProblem } = vm.runInNewContext(['normalize', 'codeProblem'].map((f) => fnSource.match(new RegExp(`function ${f}[\\s\\S]*?\\n}\\n`))[0]).join('')
  + `const NEW_CODE = ${fnSource.match(/const NEW_CODE = (\d+)/)[1]}; ({ normalize, codeProblem })`);
const familyKey = (code) => `fam:${crypto.createHash('sha256').update(`imanstars:${normalize(code)}`).digest('hex').slice(0, 32)}`;

const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};
const saveState = () => fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));

function run(args, { input, quiet = false, allowFail = false } = {}) {
  const res = spawnSync(`${WRANGLER} ${args}`, {
    cwd: ROOT,
    shell: true,
    encoding: 'utf8',
    input,
    stdio: quiet || input !== undefined ? ['pipe', 'pipe', 'pipe'] : 'inherit',
  });
  const out = `${res.stdout || ''}${res.stderr || ''}`;
  if (res.status !== 0 && !allowFail) {
    if (quiet || input !== undefined) console.error(out);
    console.error(`\n✗ wrangler ${args.split(' ')[0]} failed.`);
    process.exit(1);
  }
  return { ok: res.status === 0, out };
}

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(question, (a) => { rl.close(); resolve(a.trim()); }));
}

async function main() {
  console.log('☁️  Publishing Iman Stars to Cloudflare Pages\n');

  const build = spawnSync(process.execPath, [path.join(__dirname, 'build.js'), '--release'], { cwd: ROOT, stdio: 'inherit' });
  if (build.status !== 0) process.exit(1);

  // 1. Logged in?
  if (!run('whoami', { quiet: true, allowFail: true }).out.match(/associated with the email|You are logged in/i)) {
    console.log('Opening the browser so you can log in to Cloudflare (free account)…');
    run('login');
  }

  // 2. Somewhere to keep games, players and flags.
  if (!state.kvId) {
    console.log('Creating storage for your games…');
    const { out } = run('kv namespace create imanstars-data', { quiet: true });
    state.kvId = out.match(/([0-9a-f]{32})/)?.[1];
    if (!state.kvId) {
      console.error(out);
      console.error('✗ Could not read the new storage id.');
      process.exit(1);
    }
    saveState();
  }
  const kvId = state.kvId;
  fs.writeFileSync(TOML, [
    '# Cloudflare Pages settings, written by tools/deploy.js.',
    `name = "${PROJECT}"`,
    'pages_build_output_dir = "dist"',
    'compatibility_date = "2025-01-01"',
    '',
    '[[kv_namespaces]]',
    'binding = "STORE"',
    `id = "${kvId}"`,
    '',
    '[[durable_objects.bindings]]',
    'name = "CAST_ROOM"',
    'class_name = "CastRoom"',
    'script_name = "iman-stars-cast"',
    '',
    '[[durable_objects.bindings]]',
    'name = "RATE_LIMIT"',
    'class_name = "RateLimiter"',
    'script_name = "iman-stars-cast"',
    '',
  ].join('\n'));

  // 3. The Pages project.
  if (!state.project) {
    const list = run('pages project list', { quiet: true, allowFail: true }).out;
    if (!list.includes(PROJECT)) {
      console.log(`Creating the project "${PROJECT}"…`);
      run(`pages project create ${PROJECT} --production-branch main`, { quiet: true });
    }
    state.project = PROJECT;
    saveState();
  }

  // 4. Bring the games you already played at home into the cloud, as your family.
  if (!state.seeded) {
    const files = ['history', 'profiles', 'review'].filter((n) => fs.existsSync(path.join(ROOT, 'data', `${n}.json`)));
    if (files.length && (await ask(`Bring your existing games, players and question reviews from data/ online as your family? (y/N) `)).toLowerCase().startsWith('y')) {
      const name = (await ask('Family name (e.g. Mustafa): ')) || 'My';
      let code = '';
      while (codeProblem(code)) {
        code = await ask('Choose your family code (at least 12 letters or numbers, not only digits, something only your family would guess): ');
      }
      const key = familyKey(code);
      if (run(`kv key get "${key}:meta" --namespace-id ${kvId} --remote`, { quiet: true, allowFail: true }).ok) {
        console.log('✗ A family already uses that code. Run this again and choose another one.');
        process.exit(1);
      }
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'imanstars-'));
      const meta = path.join(tmp, 'meta.json');
      fs.writeFileSync(meta, JSON.stringify({ name, created: new Date().toISOString() }));
      for (const n of files) {
        run(`kv key put "${key}:${n}" --path "${path.join(ROOT, 'data', `${n}.json`)}" --namespace-id ${kvId} --remote`, { quiet: true });
        console.log(`✓ copied ${n}`);
      }
      run(`kv key put "${key}:meta" --path "${meta}" --namespace-id ${kvId} --remote`, { quiet: true });
      fs.rmSync(tmp, { recursive: true, force: true });
      console.log(`✓ Your family is ready. On each device choose "We have a family code" and type: ${code}`);
    }
    state.seeded = true;
    saveState();
  }

  // 5. Deploy the Cast room relay and rate limiter Worker (Durable Objects) first: Pages binds to its classes.
  const castConfig = path.join(ROOT, 'cast-worker', 'wrangler.toml');
  if (fs.existsSync(castConfig)) {
    console.log('Deploying Cast room relay worker…');
    run('deploy --config cast-worker/wrangler.toml', { quiet: true });
    console.log('✓ Cast worker deployed (iman-stars-cast)');
  }
  const { out } = run(`pages deploy dist --project-name ${PROJECT} --branch main --commit-dirty=true`, { quiet: true });
  // The deploy link looks like https://<build>.<site>.pages.dev; the everyday link drops the build part.
  const url = out.match(/https:\/\/[^\s]+\.pages\.dev/g)?.pop() || '';
  const site = url.replace(/^https:\/\/[0-9a-f]+\./, 'https://') || `https://${PROJECT}.pages.dev`;
  state.url = site;
  saveState();
  console.log(`\n✓ Published! Your game: https://iman-stars.com (also ${site})`);
  console.log('  On a phone, open it and choose "Add to Home Screen" to play offline.');
}

main();

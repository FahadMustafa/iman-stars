# iman-stars

Family Islamic quiz for one shared screen (`نجوم الإيمان`). Arabic first, English optional per player, Hanbali fiqh, chimes only (no music). Zero runtime npm dependencies.

The repo is public (open source: MIT code, CC BY-SA 4.0 questions). Fahad pushes straight to `main`; outside contributors send pull requests, which must pass the required `ci / verify` check (`npm run check`, `npm test`, `npm run build` via the shared workflow in `FahadMustafa/.github`). Deployment stays manual. Everything committed is public: no secrets, personal email addresses, deployment IDs or private notes. Cloudflare details live in the beads memory `iman-stars-deploy`.

## Run, Validate & Deploy

```bash
node server.js                    # local single-family server at http://localhost:5050 (saves to data/)
node tools/validate-questions.js  # validate all question files (ids, types, bilingual fields, duplicates)
node tools/build.js               # build dist/ for hosting and check index.html + tv.html + sw.js include all question files
node tools/deploy.js              # build + deploy cast-worker + publish to Cloudflare Pages (https://iman-stars.com, also https://iman-stars.pages.dev) via npx wrangler@4
node tools/reports.js [--local]   # list player question reports by question (hosted KV, or data/reports.json)
npm test                          # all tools/test-*.js suites (node --test); npm run check / npm run build = validate / release build
```

## Architecture Overview

- Static vanilla JS/CSS PWA (`index.html`, `tv.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `icons/`).
- Question bank: 582 bilingual (`ar`/`en`) questions across `js/questions*.js` (`mcq`, `tf`, `who`, `order` types; levels 1–3). Any new `js/questions*.js` file must be listed in `index.html`, `tv.html`, and `sw.js` (`tools/build.js` enforces this).
- Local mode: `server.js` serves static files on `127.0.0.1:5050` and persists `history`, `profiles` and `review` to `data/*.json` (gitignored). It refuses unknown `Host` headers (DNS rebinding; allowed: localhost, the machine name and `.local`, current interface addresses, plus `ALLOWED_HOSTS`) and requires its own Origin plus JSON on writes and cast upgrades.
- XSS: every value from storage, the server, the cast socket, the URL or user input goes through `esc()` or `num()` before reaching `innerHTML`; saved and imported data is cleaned on load (`migrateSettings`, `cleanPlayers`, `cleanHistory`, `normalizeReview` in `js/game.js`). `tr()` escapes unknown keys and `icon()` only accepts known glyph names. `tools/build.js` writes a CSP (`script-src 'self'`) into `dist/_headers`, so no inline scripts or `on*=` handlers; `tools/test-escape.js` renders every screen with hostile data.
- Live at https://iman-stars.com (Search Console verified). `functions/_middleware.js` 301s `www` to the apex; `tools/build.js` writes `dist/_routes.json` so Functions run only for `/` and `/api/*`, plus `robots.txt`, `sitemap.xml` and `_headers` (`iman-stars.pages.dev` is `noindex` but kept working for existing families' local data).
- Hosted mode: Cloudflare Pages + KV + Durable Objects (`wrangler.toml`, KV binding `STORE`, DO bindings `CAST_ROOM` and `RATE_LIMIT` → `iman-stars-cast`, project `iman-stars`; `.deploy-state.json` and root `wrangler.toml` are untracked local files written by `tools/deploy.js`, see beads memory `iman-stars-deploy`). `functions/api/[name].js` implements multi-family storage keyed by a SHA-256 hash of each family's normalized code. New codes need 12+ normalized characters, not all digits and not one repeated character (`codeProblem`); existing 8+ character codes keep working. History keeps the newest 500 games.
- API guard: `functions/api/[name].js`, `report.js` and `cast.js` share one guard block (same-site Origin on writes and WebSocket upgrades, `application/json` bodies, capped body reads, IPv6 bucketed by /64, per-IP hourly limits). Limits are atomic counters in the `RateLimiter` Durable Object in `cast-worker/`; any limiter or KV failure answers 429/503, never falls through. Wrong family codes: 20/hour (a right code refunds its slot, a request with no code costs nothing); new families: 10/hour; reports: 30/hour; cast upgrades: 120/hour.
- Question reports: the flag sheet hides a question for the family and, unless turned off, POSTs an anonymous report (id, revision, language, reasons, opt-in note) to `functions/api/report.js` (KV `report:*` keys expiring after 180 days, report in key metadata, 30/hour per IP). `tools/reports.js` strips control characters and escape sequences from notes before printing. `server.js` reuses its `parseReport` and appends to `data/reports.json`. Flags store `rev` and hide only that revision, so an edited question returns.
- Cast to TV: `tv.html` (`js/tv.js`, `js/qr.js`, `css/tv.css`) shows a 10-foot stage with QR/6-char code pairing (a new TV may only claim a room no phone holds); `js/cast.js` drives it from the host phone over `/api/cast` WebSockets (in production via `functions/api/cast.js` + `cast-worker/` SQLite Durable Object `CastRoom`; locally via `tools/cast-relay.js` in `server.js`).
- Updates: `sw.js` is network-first; `js/actions.js` calls `registration.update()` on visibility and hourly, and `render()` reloads at the home screen once a new service worker takes over.
- Arabic narration: Gemini Achird clips generated offline by `tools/narration.js` into `.narration/` (gitignored), bundled by `tools/build.js` into `dist/audio/` (content-hashed MP3s + `audio/index.json`), played by `js/narrator.js`; English uses device speech.
- Git remote `origin` (`FahadMustafa/iman-stars`, public) uses a repo-local credential helper pointing at the `FahadMustafa` `gh` account. Never add a beads Dolt remote: it would publish the issue database.

## Conventions & Patterns

- Keep `normalize()` and `codeProblem()` in `functions/api/[name].js` in step with `normCode` and `codeProblem` in `js/game.js` (both reused by `tools/deploy.js`). Never change `normalize()` or the hash input: existing families' KV keys depend on them.
- Keep the shared guard block identical in the three Pages Functions (`tools/test-family.js` checks), and `MAX_GAMES`, `MAX_BODY` and `newest()` (history trimmed by JSON bytes, so a kept list always fits a PUT) in step between `functions/api/[name].js` and `js/storage.js`.
- Keep `REASONS` in `functions/api/report.js` in step with `FLAG_REASONS` in `js/game.js`. `revisionOf()` lives in `js/publisher.js` (shared by the browser, `tools/reports.js` and tests).
- Keep `AVATARS` in `js/tv.js` in step with `js/game.js`, and keep `CAST_CHARS` and the 6-character room code length in step across `cast-worker/index.js`, `functions/api/cast.js`, `tools/cast-relay.js`, `js/cast.js` and `js/tv.js` (`tools/test-cast.js` checks).
- Fixing a reported question: edit it (its revision changes, so old reports show as stale and family flags release it), get publisher approval again, then deploy.
- New public files need adding to `PUBLIC` in `tools/build.js` and the file list in `tools/test-release.js`. A new `tools/test-*.js` suite is picked up by `npm test` automatically.
- Never delete `.deploy-state.json`: without it `tools/deploy.js` creates a new KV namespace and families lose their data.
- Run `node tools/validate-questions.js` after editing any question file, and `node tools/build.js` after adding files or changing `sw.js`.

<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:46cd31e7 -->
## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for persistent knowledge — do NOT use MEMORY.md files

**Architecture in one line:** issues live in a local Dolt DB; sync uses `refs/dolt/data` on your git remote; `.beads/issues.jsonl` is a passive export. See https://github.com/gastownhall/beads/blob/main/docs/core-concepts/sync-concepts.md for details and anti-patterns.

## Agent Context Profiles

The managed Beads block is task-tracking guidance, not permission to override repository, user, or orchestrator instructions.

- **Conservative (default)**: Use `bd` for task tracking. Do not run git commits, git pushes, or Dolt remote sync unless explicitly asked. At handoff, report changed files, validation, and suggested next commands.
- **Minimal**: Keep tool instruction files as pointers to `bd prime`; use the same conservative git policy unless active instructions say otherwise.
- **Team-maintainer**: Only when the repository explicitly opts in, agents may close beads, run quality gates, commit, and push as part of session close. A current "do not commit" or "do not push" instruction still wins.

## Session Completion

This protocol applies when ending a Beads implementation workflow. It is subordinate to explicit user, repository, and orchestrator instructions.

1. **File issues for remaining work** - Create beads for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **Handle git/sync by active profile**:
   ```bash
   # Conservative/minimal/default: report status and proposed commands; wait for approval.
   git status

   # Team-maintainer opt-in only, unless current instructions forbid it:
   git pull --rebase
   bd dolt push
   git push
   git status
   ```
5. **Hand off** - Summarize changes, validation, issue status, and any blocked sync/commit/push step

**Critical rules:**
- Explicit user or orchestrator instructions override this Beads block.
- Do not commit or push without clear authority from the active profile or the current user request.
- If a required sync or push is blocked, stop and report the exact command and error.
<!-- END BEADS INTEGRATION -->

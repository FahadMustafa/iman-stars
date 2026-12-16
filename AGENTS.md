# iman-stars

Family Islamic quiz for one shared screen (`نجوم الإيمان`). Arabic first, English optional per player, Hanbali fiqh, chimes only (no music). Zero runtime npm dependencies.

## Run, Validate & Deploy

```bash
node server.js                    # local single-family server at http://localhost:5050 (saves to data/)
node tools/validate-questions.js  # validate all question files (ids, types, bilingual fields, duplicates)
node tools/build.js               # build dist/ for hosting and check index.html + sw.js include all question files
node tools/deploy.js              # build + publish to Cloudflare Pages (https://iman-stars.com, also https://iman-stars.pages.dev) via npx wrangler@4
```

## Architecture Overview

- Static vanilla JS/CSS PWA (`index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `icons/`).
- Question bank: 582 bilingual (`ar`/`en`) questions across `js/questions*.js` (`mcq`, `tf`, `who`, `order` types; levels 1–3). Any new `js/questions*.js` file must be listed in both `index.html` and `sw.js` (`tools/build.js` enforces this).
- Local mode: `server.js` serves static files on `127.0.0.1:5050` and persists `history`, `profiles` and `review` to `data/*.json` (gitignored).
- Hosted mode: Cloudflare Pages + KV (`wrangler.toml`, KV binding `STORE`, project `iman-stars`, state in `.deploy-state.json`). `functions/api/[name].js` implements multi-family storage keyed by a SHA-256 hash of each family's normalized code (with per-IP rate limiting).
- Git remote `origin` (`FahadMustafa/iman-stars`, private) uses a repo-local credential helper pointing at the `FahadMustafa` `gh` account.

## Conventions & Patterns

- Keep `normalize()` in `functions/api/[name].js` in step with `normCode` in `js/game.js` (also reused by `tools/deploy.js`).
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

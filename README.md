# نجوم الإيمان | Iman Stars

A family Islamic quiz for two to six people sharing one screen. Each player chooses a level and a language, with Arabic as the default and English available throughout. Fiqh questions follow the Hanbali school. The game uses chimes and optional device speech.

**Question review.** On 15 December 2026, the publisher approved all 582 current questions for play in one decision. Independent scholarly review of the answers, translations and cited sources remains pending. Changes to a question invalidate its approval.

## Play at home

Run `node server.js` and open http://localhost:5050, or double-click `start.bat` on Windows. The server needs no npm packages and saves one household in `data/`. For testing, point `DATA_DIR` at a temporary folder. Set `HOST=0.0.0.0` if you want another device on your home Wi-Fi (such as a TV or phone) to reach the local server.

**Cast to TV.** Open `/tv` on a Smart TV browser, a laptop plugged into HDMI, or a tablet propped up on the table. Scan the QR code with a phone (or tap the TV button in the top bar and enter the 4-character code) to use the phone as a shared controller while the TV shows a 10-foot stage with chimes and narration. Your family code and history stay on the phone; the room relay keeps no family data and locks the room to the paired phone. For Apple TV or browserless Chromecasts, mirror your screen with AirPlay or Cast Screen instead.

Choose **Play now** to start a guest game. Edit the two nicknames or add players, then start. A guest can keep playing locally or transfer the latest result to a family. Export a backup first to keep earlier guest games and notes.

- **Quick Game** has four rounds. **Family Night** uses the rounds and length selected in Settings.
- Pick the answer and True or false earn 10 points. Who am I earns 15, 10 or 5 as clues appear. Put in order earns 15 for a perfect sequence or 5 for two correct positions.
- Lightning earns 5 per correct statement. Buzz-in earns 10 for a correct answer and costs 5 for a miss or pass. Beginners can buzz first. Scores stop at zero.
- The board starts at 20 for your level. Each level up or down changes the value by 10, with a minimum of 5.
- **Final Challenge** offers two, three or four choices for 10, 20 or 30 points. A miss or timeout earns zero. Bonuses, penalties, lifelines and second chances do not apply. A correct Super challenge earns the Summit badge.
- With surprises enabled, golden questions double the score and the trailing player can pick one of three mystery stars between rounds. Ranks run from Seed to Knowledge Star. Older saves keep their points and badges.
- Standard keeps the original clocks. Fast shortens them by a quarter, rounded up. Relaxed removes deadlines and gives each player five Lightning statements.
- **Car mode** lets a passenger read and record correct answers. **Learn together** offers up to five discussion questions without scores. Open a profile to practise missed questions. Anyone looking at the screen can see them. Practice earns no points or stars.
- Each completed game or learning session lights one star in the family sky. A paused game stays on that browser. Practice leaves it intact. Load the game online once before playing offline.

## Family data

The hosted version stores profiles, settings, completed games and review notes in Cloudflare KV. Use nicknames. The browser remembers the family code. Anyone with the code can read, change or delete the family’s data. **Add another device** includes the code in the link. **Invite another family** shares the public address.

Clearing scores keeps profiles and notes. Leaving removes the family from this browser. Deleting a hosted family requires an online connection and a fresh code confirmation. The server reserves the hashed code permanently to prevent reuse.

Cloudflare changes can take time to propagate, and a device may retain its copy until it reconnects. Exported backups remain with whoever downloaded them.

Flagging hides that version of a question for the family and pauses the clock. Once the question is edited, it plays again. Parents can undo, change its level or retire it in Settings. **Reviewed questions only** adds a family filter without granting publisher approval.

**Reports to the team.** Saving a flag also sends an anonymous report to `/api/report` unless the player turns it off. The report contains the question ID, revision, language and reasons, plus the note only when the player ticks **Include my note**. It never includes names, the family code or the IP address. Each device can send 30 reports an hour, counted under its IP address for one hour (as wrong family codes already are). Reports sent offline are dropped, but the family flag still applies. `node tools/reports.js` lists them by question; use `--local` for `data/reports.json` from `node server.js`. A report on an older revision is marked stale. To fix a question, edit it, get publisher approval again and deploy.

**Updates.** Open apps check for a new version when they come back into view and every hour. The new version loads at the home screen, never mid-game.

## Arabic narration

Run `node tools/narration.js --level 3` to index approved questions through level 3 and count missing recordings. It makes no network requests. Add `--free --wait` to generate missing Achird clips (48 kbps mono MP3) one line at a time and resume after quota resets. The default level is 1.

Generation needs FFmpeg, Google Cloud application default credentials and `~/.config/iman-stars/narration.json`. Set `project` to the Google Cloud project ID, `number` to its numeric ID as a string and `keyName` to the full resource name of its Gemini-only key. The tool checks that billing is disabled before each request.

The local `.narration/` folder (gitignored) holds the manifest and MP3 files. `server.js` serves `/audio/` from `.narration/` locally, and `tools/build.js` bundles `dist/audio/index.json` plus all referenced MP3s for hosting (cached on demand in the service worker's persistent audio cache). English players continue using browser speech synthesis.

## Review and build

Add bilingual questions to `js/questions*.js`. Register new files in `index.html`, `tv.html` and `sw.js`.

- `node tools/validate-questions.js --init-review` adds missing pending entries to the nine category files in `tools/review/`. Existing evidence stays intact.
- Each entry has an ID, SHA-256 fingerprint of both languages and the answer, type, category and base level, a precise source locator, a finding, a disposition (`pending`, `withheld` or `approved`) and an approval evidence reference. Recheck edited material before updating its fingerprint or evidence.
- `node tools/validate-questions.js --generate` regenerates the draft approval list. `node tools/build.js` builds the playable draft in `dist/`. Keep this build private.
- `node tools/build.js --release` checks for stale approvals and empty pools and includes only approved questions. The evidence files stay outside the build. Verify all modes and roster sizes with the approved inventory before publishing.
- `node tools/deploy.js` runs the release build, deploys the Cast room relay Worker (`cast-worker/`), and publishes to Cloudflare Pages. It can provision storage and offer to import the home household on first use. The live site is https://iman-stars.com (Pages custom domain; `www` serves the same build). `iman-stars.pages.dev` still works for families already playing there but is `noindex`, and the canonical URL points search engines to the domain.

Run the isolated checks with `for test in tools/test-*.js; do node "$test" || exit 1; done` in Bash.

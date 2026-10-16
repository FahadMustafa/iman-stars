# نجوم الإيمان — Iman Stars

A family Islamic quiz for one shared screen. Arabic first, English optional per player, Hanbali fiqh, chimes only (no music).

## Play at home

Double-click `start.bat`, or run:

```
node server.js
```

then open http://localhost:5050. Needs Node.js (no packages to install).

## Play anywhere, and share with other families (free hosting)

The game can live on Cloudflare Pages for free. Any number of families can use the same link: each family has its own private **family code**, and their games, players, badges and flags are kept separately under it.

```
node tools/deploy.js
```

The first run opens a browser so you can log in to Cloudflare (a free account is enough). It then:

1. creates storage for the games,
2. offers to bring the games you've already played at home (`data/`) online as **your** family. You choose your family name and code.
3. publishes the game and prints its link (something like `https://iman-stars.pages.dev`).

Run the same command again whenever you change the game or add questions. To share with another family, just send them the link (Settings → Family → Invite another family).

### First time on a device

1. Choose Arabic or English.
2. **Start a new family**: enter your family name and **choose your own family code**, something easy for you to remember but hard for others to guess (e.g. *Mustafa Falcons 2015* or *صقور البيت الأخضر ٢٠١٥*). It needs at least 8 letters or numbers. Spaces, capitals, Arabic diacritics and letter variants (أ/ا, ة/ه, ى/ي) don't matter when typing it.
   — or — **We have a family code**: type it and carry on where you left off.
3. Add your players, and you're done.

Each device remembers the code after that. It's always in **Settings → Family**, where **Add another device** sends a link that opens the game with the code already filled in.

There are no accounts or emails. The code is the key to a family's data, so keep it to the family. To make guessing hard, the server only stores a hash of each code and blocks a device after 20 wrong codes in an hour.

On a phone, open the link and choose **Add to Home Screen**. It then opens like an app and works offline. Anything you do without a connection (finished games, flags) is kept on the phone and synced when you're back online.

## How it works

- **Players**: 2–6 players, each with a level (⭐ beginner, ⭐⭐ intermediate, ⭐⭐⭐ adults) and a question language. Everyone gets questions at their own level, so it's fair.
- **8 round types** (switch each on or off in Settings):
  - ❓ **Pick the answer** and ⚖️ **True or false**: 10 points each.
  - 🕵️ **Who am I?**: fewer clues = more points (15 / 10 / 5).
  - 🔢 **Put in order**: tap four items in the right order. Perfect = 15, two or more in place = 5.
  - ⚡ **Lightning round**: as many true/false as you can before time runs out, 5 points each. The chime climbs higher with every right answer in a row.
  - 🛎️ **Buzz-in**: everyone at once. First to hit their buzzer answers (+10, or −5 if wrong). Younger players get a head start: ⭐ right away, ⭐⭐ after 1.5s, ⭐⭐⭐ after 3s.
  - 🧩 **Challenge board**: pick a category and level from a grid. Your own level = 20 points, each level harder +10, easier −10.
  - 🎲 **Final wager** (always last): see the category, bet some of your points, then answer at your level.
- **⚡ Quick game**: four short rounds, about 10 minutes.
- **🚗 Car mode**: one person holds the phone and reads aloud, everyone shouts the answer, and the reader taps who got it right. Made for road trips.
- **Surprises** (can be turned off): ✨ golden questions are worth double, and after each round the last-place player spins the 🎡 **comeback wheel** for points, a new joker, or a 🛡️ shield that protects their final wager.
- **Jokers**: each player has one ×2 and one 50:50 per game. Three right in a row = +5 bonus. Get it wrong and it becomes a 🙋 **opportunity**: someone else can answer it for 5 points.
- **Ranks and badges**: points add up over every game to climb from 🌱 Seedling to 👑 Iman legend. There are 24 badges to unlock (streaks, opportunities taken, perfect games, category mastery). Tap a player on the home screen or leaderboard to see theirs.
- **No repeats**: a question never appears twice in a game, and questions from the last 2 games are skipped.

## Flagging questions while you play

Every question has a ⚑ button, including during lightning and buzz-in rounds. Tap it and pick what's wrong: *too easy*, *too hard for this level*, *wrong answer*, *confusing*, *translation/typo*, *source*, plus an optional note. The timer pauses while the flag sheet is open. Flagged questions are skipped in future games.

Later, open **Question review → ⚑ Flagged** to deal with each one:

- **It's fine, put it back** (also marks it reviewed)
- **⬆ / ⬇ Move to a harder or easier level** (for "too easy" and "too hard" flags)
- **Remove from play**
- **📋 Copy list**: copies every flagged question with its reasons and notes, ready to paste to whoever fixes the bank (you can paste it straight to Claude).

## Reviewing questions (parents)

New questions start **unreviewed**. Open **Question review**, check each question against its source, and mark it reviewed. With "Reviewed questions only" on, only reviewed questions are played; otherwise everything not flagged is used. Search and filters help you work through the bank.

## Saved files

At home, everything is saved as JSON in `data/` (one family, no code needed). When hosted, each family has the same three files in Cloudflare KV, under their family code.

- `history.json`: every finished game (the leaderboard, ranks and badges are built from this)
- `profiles.json`: players and settings
- `review.json`: reviewed, flagged, removed and re-levelled questions

**Settings → Data** can download a backup file or restore one, which is another way to move everything between devices.

## Adding questions

There are 582 questions, in `js/questions*.js`. Add your own in the same format (types: `mcq`, `tf`, `who`, `order`), list any new file in `index.html` and `sw.js`, then check your work:

```
node tools/validate-questions.js
```

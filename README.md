# 🕵️ Vowel Thief — a word game

[![Build a Word Game People Want to Play](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jinan86/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jinan86/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Vowel Thief** is an original word game built for the
[Build a Word Game People Want to Play](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
bounty on make.fun. A thief stole every vowel (A E I O U) from the word —
read the clue, study the consonant pattern, and guess the full word
before your lives run out.

## How to play

- **Read the clue** — each round gives one definition, e.g. “to finish
  something”, and the pattern the thief left behind, e.g. `C_MPL_T_`.
- **Type the full word** on your keyboard (A–Z), then press **Enter** or
  click **Submit**. Backspace deletes a letter.
- **3 lives per round** — a wrong guess costs 1 life. Lose all 3 and the
  round ends with the answer revealed.
- **Scoring** — 100 points on the 1st try, 60 on the 2nd, 30 on the 3rd,
  plus a **+10 streak bonus** for every round solved in a row.
- **Buy back a vowel** — stuck? Spend 15 points to reveal one stolen
  vowel. Spend wisely: the points come out of your score.
- **8 rounds per game** — 48 everyday English words in the list, shuffled
  fresh every game (`?seed=N` replays the same order).

## The twist

Most word games hand you the letters. Here the thief took the vowels —
the very sounds that hold a word together — and left only consonants and
a clue. Every guess is a bet between spending a life and spending points
on a vowel, and every streak makes the next round worth more.

## Run it

No build step, no network. Serve `game/` with any static server and open
`game/index.html` in desktop Chrome:

```
node serve.ts   # then open http://localhost:8080
```

Screenshots are deterministic: `?shot=start|play|end&seed=7` stages each
scene from the real rules (see `game/src/shots.js` and `shots.json`).

## Files

- `game/index.html` — page shell and styling
- `game/src/words.js` — the 48-word list with clues, vowel helpers
- `game/src/state.js` — game state, scoring, buy-back, round flow
- `game/src/render.js` — the title, play and game-over screens
- `game/src/input.js` — keyboard and mouse input
- `game/src/shots.js` — deterministic screenshot scenes
- `game/src/main.js` — boot and the game loop
- `main.ts` — the entry program: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library

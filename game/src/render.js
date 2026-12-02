// Drawing only: the three screens of Vowel Thief as DOM, built once and
// updated from the game state. Title (how-to-play), play, and game over.
import { ROUNDS_PER_GAME, visiblePattern, BUYBACK_COST } from './state.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

const HOW_TO_PLAY = [
  'The thief stole every vowel (A E I O U) from the word.',
  'Read the clue and the consonant pattern, type the full word.',
  '3 lives per round — a wrong guess costs 1 life.',
  'Score: 100 / 60 / 30 points by try, +10 per streak round.',
  'Buy back a vowel for 15 points when you are stuck.',
  '8 rounds per game. No word repeats.',
];

const CONTROLS = [
  'Type letters on your keyboard — A to Z only.',
  'Enter submits your guess. Backspace deletes a letter.',
  'Click the buttons with your mouse: Submit, Buy a vowel, Next round.',
  'Enter also starts the game and moves to the next round.',
];

/** Build the static DOM skeleton inside the page and return its handles. */
export function createRenderer(root) {
  root.innerHTML = `
    <header class="topbar">
      <div class="brand">🕵️ VOWEL THIEF</div>
      <div class="hud">
        <span id="hud-round">Round 1 / 8</span>
        <span id="hud-score">Score 0</span>
        <span id="hud-streak">Streak 0</span>
        <span id="hud-lives">❤❤❤</span>
      </div>
    </header>
    <main id="screen"></main>
    <footer class="foot">A word game about a thief who steals vowels. No network, no sign-up — just guess the word.</footer>`;

  const screen = root.querySelector('#screen');
  const hud = {
    round: root.querySelector('#hud-round'),
    score: root.querySelector('#hud-score'),
    streak: root.querySelector('#hud-streak'),
    lives: root.querySelector('#hud-lives'),
  };
  return { root, screen, hud };
}

/** Lives as hearts: filled for lives left, empty for lives lost. */
export function livesHearts(lives, total) {
  return '❤'.repeat(lives) + '♡'.repeat(Math.max(0, total - lives));
}

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** The title screen: name, the twist, full rules and controls. */
export function drawTitle(screen) {
  screen.innerHTML = `
    <section class="panel title">
      <p class="kicker">A WORD GAME WITH A TWIST</p>
      <h1>VOWEL THIEF</h1>
      <p class="tagline">A thief stole every vowel from the word.<br>Can you guess what it was?</p>
      <div class="example">
        <span class="pattern">C_MPL_T_</span>
        <span class="example-clue">“to finish something” → <b>COMPLETE</b></span>
      </div>
      <div class="cols">
        <div><h2>How to play</h2>
        <ul class="rules">${HOW_TO_PLAY.map((rule) => `<li>${esc(rule)}</li>`).join('')}</ul></div>
        <div><h2>Controls</h2>
        <ul class="rules">${CONTROLS.map((rule) => `<li>${esc(rule)}</li>`).join('')}</ul></div>
      </div>
      <button id="btn-start" class="big">▶ Start the game</button>
      <p class="hint">8 rounds · 3 lives each · buy back vowels for 15 points</p>
    </section>`;
}

/** The play screen: clue, pattern, guess box, feedback, buttons. */
export function drawPlay(screen, game) {
  const round = game.round;
  const pattern = visiblePattern(round);
  const tiles = [...pattern]
    .map((letter) => `<span class="tile${letter === '_' ? ' missing' : ''}">${letter === '_' ? '·' : letter}</span>`)
    .join('');
  const done = round.solved || round.failed;
  screen.innerHTML = `
    <section class="panel play">
      <p class="round-label">ROUND ${game.roundIndex + 1} OF ${ROUNDS_PER_GAME} · ${round.lives} ${round.lives === 1 ? 'LIFE' : 'LIVES'} LEFT</p>
      <p class="clue">💡 Clue: <b>${esc(round.clue)}</b></p>
      <div class="tiles">${tiles}</div>
      <p class="pattern-line">Consonants the thief left behind: <b>${esc(pattern)}</b></p>
      <div class="guess-row">
        <input id="guess" type="text" maxlength="12" autocomplete="off" spellcheck="false"
          placeholder="Type the full word…" value="${esc(round.guess)}" ${done ? 'disabled' : ''}>
        <button id="btn-submit" class="primary" ${done ? 'disabled' : ''}>Submit ⏎</button>
      </div>
      <div class="actions">
        <button id="btn-buy" ${done ? 'disabled' : ''}>Buy back a vowel (−${BUYBACK_COST} pts)</button>
        <button id="btn-next" class="primary" ${done ? '' : 'disabled'}>${game.roundIndex + 1 >= ROUNDS_PER_GAME ? 'See my results →' : 'Next round →'}</button>
      </div>
      <p id="feedback" class="feedback ${round.feedbackKind}">${round.feedback ? esc(round.feedback) : 'Type your guess, then press Enter or Submit.'}</p>
      <p class="tries">Tries this round: ${round.tries} · Vowels bought back: ${round.bought} · Score: ${game.score} · Streak: ${game.streak}</p>
    </section>`;
  const input = screen.querySelector('#guess');
  if (input && !done) input.focus();
}

/** The game-over screen: final score plus a breakdown of every round. */
export function drawOver(screen, game) {
  const solved = game.history.filter((entry) => entry.solved).length;
  const rows = game.history
    .map((entry, index) => `<tr>
        <td>${index + 1}</td><td>${esc(entry.word)}</td><td>${esc(entry.clue)}</td>
        <td>${entry.solved ? `✓ in ${entry.tries} ${entry.tries === 1 ? 'try' : 'tries'}` : '✗ unsolved'}</td>
        <td>${entry.bought} vowel${entry.bought === 1 ? '' : 's'}</td>
      </tr>`)
    .join('');
  screen.innerHTML = `
    <section class="panel over">
      <p class="kicker">THE THIEF IS CAUGHT — GAME OVER</p>
      <h1>Your haul: ${game.score} points</h1>
      <p class="tagline">You solved ${solved} of ${ROUNDS_PER_GAME} words · Best streak ${game.bestStreak}</p>
      <table class="breakdown">
        <thead><tr><th>#</th><th>Word</th><th>Clue</th><th>Result</th><th>Buy-backs</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="hint">Scoring: 100 / 60 / 30 points by try, +10 per streak round, −15 per bought vowel.</p>
      <button id="btn-again" class="big">↻ Play again</button>
    </section>`;
}

/** Refresh the top bar from the game state. */
export function drawHud(hud, game) {
  hud.round.textContent = game.over
    ? 'Game over'
    : `Round ${Math.min(game.roundIndex + 1, ROUNDS_PER_GAME)} / ${ROUNDS_PER_GAME}`;
  hud.score.textContent = `Score ${game.score}`;
  hud.streak.textContent = `Streak ${game.streak}`;
  hud.lives.textContent = game.round ? livesHearts(game.round.lives, 3) : '❤❤❤';
}

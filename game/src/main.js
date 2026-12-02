// Boot and the one loop: the game moves between three screens — title
// (how-to-play), play and game over — and the renderer repaints the screen
// from the state after every action.
//
// ?seed=N fixes the word order. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it and sets
// window.__shotReady for a screenshot.
import { createGame, startRound, submitGuess, buyBackVowel, finishRound, roundDone } from './state.js';
import { createInput, ACTION_BUY, ACTION_NEXT, ACTION_START, ACTION_SUBMIT } from './input.js';
import { createRenderer, drawHud, drawOver, drawPlay, drawTitle, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const status = document.getElementById('status');
const renderer = createRenderer(root);
const game = createGame(seed);

/** Announce a message for screen readers. */
function announce(message) {
  status.textContent = message;
}

/** Paint the current screen from the game state. */
function paint(screen) {
  if (screen === SCREEN_TITLE) drawTitle(renderer.screen);
  else if (screen === SCREEN_PLAY) drawPlay(renderer.screen, game);
  else drawOver(renderer.screen, game);
  drawHud(renderer.hud, game);
}

function runShot(name) {
  const scene = stageShot(name, game);
  paint(scene.screen);
  window.__shotReady = true;
}

function runGame() {
  const input = createInput(renderer.screen);
  let screen = SCREEN_TITLE;

  function startGame() {
    game.roundIndex = 0;
    game.score = 0;
    game.streak = 0;
    game.bestStreak = 0;
    game.history = [];
    game.over = false;
    startRound(game);
    screen = SCREEN_PLAY;
    paint(screen);
    announce(`Round 1. Clue: ${game.round.clue}. Pattern ${game.round.word.replace(/[AEIOU]/g, '_')}.`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    paint(screen);
    announce(`Game over. Score ${game.score}.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    if (!actions) return;
    if (screen === SCREEN_TITLE && (actions & ACTION_START)) {
      startGame();
      return;
    }
    if (screen === SCREEN_OVER && (actions & ACTION_START)) {
      startGame();
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    if (actions & ACTION_BUY) {
      const letter = buyBackVowel(game);
      if (letter) announce(`Bought back the vowel ${letter} for 15 points.`);
      else announce('No vowels left to buy back.');
      paint(screen);
    }
    if (actions & ACTION_SUBMIT) {
      game.round.guess = input.currentGuess();
      const result = submitGuess(game);
      if (result === 'solved') announce(`Correct! Score ${game.score}.`);
      else if (result === 'failed') announce(`Out of lives. The word was ${game.round.word}.`);
      else if (result === 'wrong') announce(`Wrong guess. ${game.round.lives} lives left.`);
      paint(screen);
    }
    if (actions & ACTION_NEXT && roundDone(game)) {
      input.resetTyped();
      if (finishRound(game)) endGame();
      else {
        paint(screen);
        announce(`Round ${game.roundIndex + 1}. Clue: ${game.round.clue}.`);
      }
    }
  }

  // The guess box keeps its own text; the loop only reacts to actions.
  document.addEventListener('click', handleActions);
  window.addEventListener('keydown', () => {
    // Let the key land in the input first, then handle the action.
    setTimeout(handleActions, 0);
  });
  paint(screen);
  announce('Vowel Thief. Press Enter or click Start to play.');
}

if (shot) runShot(shot);
else runGame();

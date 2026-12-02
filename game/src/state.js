// The game state for Vowel Thief: eight rounds, one word each, three lives
// a round, a streak bonus, and vowels you can buy back for 15 points.
// Pure data and rules here; rendering lives in render.js.
import { WORDS, vowelPositions } from './words.js';

export const ROUNDS_PER_GAME = 8;
export const LIVES_PER_ROUND = 3;
export const BUYBACK_COST = 15;
export const POINTS_FIRST_TRY = 100;
export const POINTS_SECOND_TRY = 60;
export const POINTS_THIRD_TRY = 30;

/** A tiny seeded random generator, so ?seed=N replays the same game. */
export function createRandom(seed) {
  let value = seed >>> 0 || 1;
  return function next() {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

/** The eight words of a game, shuffled with the seeded random. */
export function pickRoundWords(random) {
  const pool = [...WORDS];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, ROUNDS_PER_GAME);
}

/** A fresh game state. */
export function createGame(seed) {
  const random = createRandom(seed);
  return {
    seed,
    words: pickRoundWords(random),
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    round: null,
    history: [],
    over: false,
  };
}

/** Start (or restart) the current round's per-round state. */
export function startRound(game) {
  const entry = game.words[game.roundIndex];
  game.round = {
    word: entry.word,
    clue: entry.clue,
    lives: LIVES_PER_ROUND,
    revealed: new Set(),
    guess: '',
    feedback: '',
    feedbackKind: '',
    tries: 0,
    bought: 0,
    solved: false,
    failed: false,
  };
  return game.round;
}

/** The pattern the player sees: consonants shown, stolen vowels as _,
 *  bought-back vowels shown again. */
export function visiblePattern(round) {
  return [...round.word]
    .map((letter, index) => {
      if (round.revealed.has(index)) return letter;
      return 'AEIOU'.includes(letter) ? '_' : letter;
    })
    .join('');
}

/** Points for solving on this try (1st, 2nd or 3rd), before the streak bonus. */
export function pointsForTry(tries) {
  if (tries <= 1) return POINTS_FIRST_TRY;
  if (tries === 2) return POINTS_SECOND_TRY;
  return POINTS_THIRD_TRY;
}

/**
 * Submit a guess. Returns 'solved', 'wrong' or 'failed'. A correct guess
 * banks points plus a streak bonus; a wrong one costs a life.
 */
export function submitGuess(game) {
  const round = game.round;
  const guess = round.guess.trim().toUpperCase();
  if (guess.length === 0 || round.solved || round.failed) return 'ignored';
  round.tries += 1;
  if (guess === round.word) {
    const base = pointsForTry(round.tries);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const bonus = (game.streak - 1) * 10;
    const earned = base + bonus;
    game.score += earned;
    round.solved = true;
    round.feedback = `Correct! +${earned} points (${base} base + ${bonus} streak bonus).`;
    round.feedbackKind = 'good';
    return 'solved';
  }
  game.streak = 0;
  round.lives -= 1;
  if (round.lives <= 0) {
    round.failed = true;
    round.feedback = `Out of lives! The word was ${round.word}. +0 points.`;
    round.feedbackKind = 'bad';
    return 'failed';
  }
  round.feedback = `Not quite — "${guess}" is wrong. ${round.lives} ${round.lives === 1 ? 'life' : 'lives'} left.`;
  round.feedbackKind = 'bad';
  return 'wrong';
}

/**
 * Buy back one stolen vowel: reveals the leftmost still-hidden vowel.
 * Costs 15 points from the total score (never below 0). Returns the
 * revealed letter, or null when nothing is left to buy.
 */
export function buyBackVowel(game) {
  const round = game.round;
  if (round.solved || round.failed) return null;
  const hidden = vowelPositions(round.word).filter((index) => !round.revealed.has(index));
  if (hidden.length === 0) return null;
  const index = hidden[0];
  round.revealed.add(index);
  round.bought += 1;
  game.score = Math.max(0, game.score - BUYBACK_COST);
  round.feedback = `Bought back the vowel "${round.word[index]}" for 15 points.`;
  round.feedbackKind = 'hint';
  return round.word[index];
}

/** Record this round in the history and move on; true when the game is over. */
export function finishRound(game) {
  const round = game.round;
  game.history.push({
    word: round.word,
    clue: round.clue,
    solved: round.solved,
    tries: round.tries,
    bought: round.bought,
    livesLeft: round.lives,
  });
  game.roundIndex += 1;
  if (game.roundIndex >= ROUNDS_PER_GAME) {
    game.over = true;
    return true;
  }
  startRound(game);
  return false;
}

/** True when the current round is done and the player may move on. */
export function roundDone(game) {
  return game.round !== null && (game.round.solved || game.round.failed);
}

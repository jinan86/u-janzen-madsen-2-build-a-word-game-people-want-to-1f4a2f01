// The screenshot scenes behind ?shot=start|play|end. Each one plays the
// real rules forward from a fresh seeded game, so every frame is what a
// short game really looks like and the same seed always gives the same frame.
import { createGame, startRound, submitGuess, buyBackVowel, finishRound } from './state.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/**
 * Set `game` to the named scene (start, play or end; any other name is
 * start) and return the screen to draw. The play scene types a partial
 * guess, buys back a vowel and answers wrong once, so the feedback line,
 * the typed letters and the buy-back are all visible. The end scene plays
 * all eight rounds through (some solved, one failed) and lands on the
 * game-over breakdown.
 */
export function stageShot(name, game) {
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE };
  }
  startRound(game);
  if (name === 'play') {
    const round = game.round;
    round.guess = round.word.slice(0, 4);
    buyBackVowel(game);
    round.guess = round.word.slice(0, round.word.length - 1) + 'X';
    submitGuess(game);
    round.guess = round.word.slice(0, 5);
    return { screen: SCREEN_PLAY };
  }
  // End scene: solve rounds 1-3 on the first try, fail round 4 after three
  // wrong guesses, solve the rest on the second try.
  for (let roundNumber = 0; roundNumber < 8; roundNumber += 1) {
    if (roundNumber > 0) startRound(game);
    const round = game.round;
    if (roundNumber === 3) {
      for (let attempt = 0; attempt < 3; attempt += 1) {
        round.guess = 'ZZZZ';
        submitGuess(game);
      }
    } else if (roundNumber >= 4) {
      round.guess = 'ZZZZ';
      submitGuess(game);
      round.guess = round.word;
      submitGuess(game);
    } else {
      round.guess = round.word;
      submitGuess(game);
    }
    finishRound(game);
  }
  return { screen: SCREEN_OVER };
}

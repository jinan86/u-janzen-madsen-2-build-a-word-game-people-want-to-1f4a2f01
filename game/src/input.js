// Keyboard and mouse input for Vowel Thief. Typing goes to the guess box;
// Enter submits, and the buttons are clicked with the mouse. One-shot
// actions are queued and taken once by the loop, so a press between two
// frames is never lost and never counted twice.
export const ACTION_SUBMIT = 1;
export const ACTION_BUY = 2;
export const ACTION_NEXT = 4;
export const ACTION_START = 8;

export function createInput(screen) {
  let actions = 0;
  let typed = '';

  function queue(flag) {
    actions |= flag;
  }

  screen.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target || target.disabled) return;
    if (target.id === 'btn-submit') queue(ACTION_SUBMIT);
    else if (target.id === 'btn-buy') queue(ACTION_BUY);
    else if (target.id === 'btn-next') queue(ACTION_NEXT);
    else if (target.id === 'btn-start' || target.id === 'btn-again') queue(ACTION_START);
  });

  window.addEventListener('keydown', (event) => {
    const input = screen.querySelector('#guess');
    if (event.key === 'Enter') {
      const start = screen.querySelector('#btn-start');
      const again = screen.querySelector('#btn-again');
      const next = screen.querySelector('#btn-next');
      if (start) queue(ACTION_START);
      else if (again) queue(ACTION_START);
      else if (next && !next.disabled) queue(ACTION_NEXT);
      else queue(ACTION_SUBMIT);
      event.preventDefault();
      return;
    }
    // Letters go straight into the guess box by the browser itself; this
    // listener only routes Enter and the buttons, so no letter is doubled.
    return;
  });

  return {
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The guess currently typed in the box (or typed while it had focus). */
    currentGuess() {
      const input = screen.querySelector('#guess');
      return (input ? input.value : typed).toUpperCase();
    },
    resetTyped() {
      typed = '';
    },
  };
}

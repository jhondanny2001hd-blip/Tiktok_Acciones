import { triggerAutoWin } from './wins.js';

/** Exposed globally so other modules can call winAndReset() */
let _winAndReset = null;
export function getWinAndReset() { return _winAndReset; }

export function initTimerWidget() {
  const display    = document.getElementById('timer-display');
  const btnStart   = document.getElementById('timer-start');
  const btnPause   = document.getElementById('timer-pause');
  const btnReset   = document.getElementById('timer-reset');
  const durationIn = document.getElementById('timer-duration');

  let remainingSeconds = 0;
  let intervalId       = null;
  let isRunning        = false;

  // ── Helpers ──────────────────────────────────────
  function parseDuration(str = '') {
    str = str.trim();
    const parts = str.split(':');
    if (parts.length === 2) {
      return (parseInt(parts[0]) || 0) * 60 + (parseInt(parts[1]) || 0);
    }
    return parseInt(str) || 0;
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function updateDisplay() {
    display.textContent = formatTime(remainingSeconds);
    if (remainingSeconds <= 10 && remainingSeconds > 0) {
      display.classList.add('timer-danger');
    } else {
      display.classList.remove('timer-danger');
    }
  }

  function stopInterval() {
    clearInterval(intervalId);
    intervalId = null;
    isRunning  = false;
  }

  function startCountdown() {
    if (isRunning) return;
    if (remainingSeconds <= 0) {
      remainingSeconds = parseDuration(durationIn?.value || '2:00');
      if (remainingSeconds <= 0) return;
    }
    isRunning  = true;
    intervalId = setInterval(() => {
      remainingSeconds--;
      updateDisplay();
      if (remainingSeconds <= 0) onReachZero();
    }, 1000);
    updateDisplay();
  }

  function resetTimer() {
    stopInterval();
    remainingSeconds = parseDuration(durationIn?.value || '2:00');
    updateDisplay();
    display.classList.remove('timer-danger', 'timer-zero-flash');
  }

  function onReachZero() {
    stopInterval();
    remainingSeconds = 0;
    updateDisplay();
    display.classList.remove('timer-danger');

    display.classList.add('timer-zero-flash');
    setTimeout(() => display.classList.remove('timer-zero-flash'), 800);

    const autoWin = document.getElementById('wins-auto')?.checked;
    if (autoWin) {
      triggerAutoWin();
      // Auto-restart timer for next round
      setTimeout(() => {
        resetTimer();
        startCountdown();
      }, 1200);
    }
  }

  /**
   * Called when the game/cube is won BEFORE timer reaches 0.
   * Registers the win and resets the timer for the next round.
   */
  function winAndReset() {
    stopInterval();
    display.classList.add('timer-zero-flash');
    setTimeout(() => display.classList.remove('timer-zero-flash'), 800);

    const autoWin = document.getElementById('wins-auto')?.checked;
    if (autoWin) {
      triggerAutoWin();
    }

    // Reset & auto-start for next round after short pause
    setTimeout(() => {
      resetTimer();
      const autoWin2 = document.getElementById('wins-auto')?.checked;
      if (autoWin2) startCountdown();
    }, 1500);
  }

  // Expose globally
  _winAndReset = winAndReset;
  window.timerWinAndReset = winAndReset; // Also on window for easy access

  // ── Init ──────────────────────────────────────────
  remainingSeconds = parseDuration(durationIn?.value || '2:00');
  updateDisplay();

  btnStart?.addEventListener('click', startCountdown);
  btnPause?.addEventListener('click', stopInterval);
  btnReset?.addEventListener('click', resetTimer);

  // 🏆 Win button: register win immediately + reset timer
  document.getElementById('timer-win')?.addEventListener('click', winAndReset);

  durationIn?.addEventListener('change', () => {
    if (!isRunning) {
      remainingSeconds = parseDuration(durationIn.value);
      updateDisplay();
    }
  });
}

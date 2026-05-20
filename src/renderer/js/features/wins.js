let _currentWins = 0;
let _winsDisplay  = null;

// ── Patrones de WIN detectados en los logs del servidor ──
// El plugin BedrockBox/StreamToEarn muestra "WIN" cuando el cubo se llena.
// Se buscan múltiples variantes para máxima compatibilidad.
const WIN_PATTERNS = [
  /WIN/i,
  /GANASTE/i,
  /has ganado/i,
  /bedrock.*fill.*done/i,
  /\[S2E\].*win/i,
  /\[BedrockBox\].*win/i,
];

// Cooldown de 8 segundos para evitar wins dobles por la misma ronda
const WIN_COOLDOWN_MS = 8000;
let lastWinTime = 0;

export function initWinsWidget() {
  _winsDisplay    = document.getElementById('wins-display');
  const goalInput = document.getElementById('wins-goal');

  const updateWins = async (val) => {
    _currentWins           = Math.max(0, val);
    _winsDisplay.innerText = _currentWins;
    await window.api.stats.setWins(_currentWins);
  };

  document.getElementById('wins-minus')?.addEventListener('click', () => {
    if (_currentWins > 0) updateWins(_currentWins - 1);
  });

  document.getElementById('wins-plus')?.addEventListener('click', () => {
    updateWins(_currentWins + 1);
  });

  goalInput?.addEventListener('change', async (e) => {
    await window.api.stats.setWinGoal(parseInt(e.target.value) || 5);
  });

  // Recibir cambios de wins desde el motor de eventos (main process)
  window.api.stats.onWinsChanged((wins) => {
    _currentWins = wins;
    if (_winsDisplay) _winsDisplay.innerText = _currentWins;
    // Flash visual para indicar cambio automático
    const panel = document.getElementById('wins-panel');
    if (panel) {
      panel.classList.add('wins-auto-flash');
      setTimeout(() => panel.classList.remove('wins-auto-flash'), 700);
    }
  });

  // Detectar WIN desde logs del servidor Minecraft
  _listenForGameWin();
}

function _listenForGameWin() {
  window.api.minecraft.onLog((line) => {
    // Solo actúa si "Wins Automáticas" está activado
    const autoWinEnabled = document.getElementById('wins-auto')?.checked;
    if (!autoWinEnabled) return;

    // Cooldown: evita contar la misma win dos veces
    const now = Date.now();
    if (now - lastWinTime < WIN_COOLDOWN_MS) return;

    // Detectar patrón de WIN en la línea del log
    const isWin = WIN_PATTERNS.some(pattern => pattern.test(line));
    if (isWin) {
      lastWinTime = now;
      console.log(`[AutoWin] Win detectada en log: "${line}"`);
      triggerAutoWin();
    }
  });
}

/**
 * Registra +1 win con efecto visual.
 * Llamado automáticamente al detectar WIN en logs,
 * o manualmente desde el botón 🏆 Win del timer.
 */
export function triggerAutoWin() {
  if (!_winsDisplay) _winsDisplay = document.getElementById('wins-display');
  const current = parseInt(_winsDisplay?.innerText || '0');
  const newVal  = current + 1;

  if (_winsDisplay) _winsDisplay.innerText = newVal;
  _currentWins = newVal;

  window.api.stats.setWins(newVal);

  // Flash dorado en el panel de wins
  const panel = document.getElementById('wins-panel');
  if (panel) {
    panel.classList.add('wins-auto-flash');
    setTimeout(() => panel.classList.remove('wins-auto-flash'), 800);
  }

  console.log(`[AutoWin] ✅ Win registrada → ${newVal}`);
}

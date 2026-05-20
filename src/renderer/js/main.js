import { initNavigation } from './core/navigation.js';
import { loadTemplates, initTemplateModals } from './features/templates.js';
import { initMinecraftControls } from './features/minecraft.js';
import { initTikTokControls, appendLiveFeed, updateLiveStats } from './features/tiktok.js';
import { initWinsWidget } from './features/wins.js';
import { initSettings } from './features/settings.js';
import { loadLayers } from './features/layers.js';
import { loadConfig } from './features/config.js';
import { initTTS } from './features/tts.js';

document.addEventListener('DOMContentLoaded', async () => {
  // Mostrar splash de carga
  const splash = document.createElement('div');
  splash.id = 'app-loading-splash';
  splash.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:16px;">
      <div style="font-size:48px;">🔮</div>
      <div style="font-size:20px;font-weight:700;letter-spacing:0.05em;">Live<span style="color:var(--accent)">Forge</span> Pro</div>
      <div style="width:180px;height:3px;background:rgba(255,255,255,0.08);border-radius:4px;overflow:hidden;">
        <div id="splash-bar" style="height:100%;width:0%;background:var(--gradient);border-radius:4px;transition:width 0.3s ease;"></div>
      </div>
      <div style="font-size:12px;color:var(--text-muted);">Cargando configuración...</div>
    </div>
  `;
  Object.assign(splash.style, {
    position: 'fixed', inset: '0', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    background: 'var(--bg)', zIndex: '9999',
    transition: 'opacity 0.35s ease'
  });
  document.body.appendChild(splash);
  
  const bar = document.getElementById('splash-bar');
  const setProgress = (p) => { if (bar) bar.style.width = p + '%'; };
  
  // Inicializar controles síncronos (no tienen awaits)
  initNavigation();
  initTemplateModals();
  initMinecraftControls();
  initTikTokControls();
  initWinsWidget();
  initSettings();
  initTTS();
  setProgress(20);

  // Cargar datos en paralelo
  await Promise.all([
    loadTemplates(),
    loadLayers(),
    loadConfig(),
  ]);
  setProgress(100);

  // Fade out del splash
  splash.style.opacity = '0';
  setTimeout(() => splash.remove(), 380);

  // Listeners para eventos en vivo
  window.api.tiktok.onEvent((event) => {
    appendLiveFeed(event);
    updateLiveStats();
  });

  // Listener para reproducción de audio
  window.api.receive('audio:play', (file) => {
    if (!file) return;
    const audio = new Audio(`antigravity-file:///audios/${file}`);
    audio.play().catch(e => console.error('Error al reproducir audio:', e));
  });
});


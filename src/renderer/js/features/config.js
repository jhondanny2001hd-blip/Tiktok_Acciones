export async function loadConfig() {
  // Cargar valores iniciales
  const tiktokUser = await window.api.config.get('tiktokUsername') || '';
  const mcUsername = await window.api.config.get('streamerMcName') || '';
  const mcPort = await window.api.config.get('mcPort') || 25565;
  
  // Settings del servidor (desde el store)
  const mcSettings = await window.api.minecraft.getSettings();

  if (document.getElementById('cfg-tiktok-user')) document.getElementById('cfg-tiktok-user').value = tiktokUser;
  if (document.getElementById('cfg-mc-username')) document.getElementById('cfg-mc-username').value = mcUsername;
  if (document.getElementById('cfg-mc-port')) document.getElementById('cfg-mc-port').value = mcPort;
  
  if (mcSettings) {
    if (document.getElementById('cfg-mc-gamemode')) document.getElementById('cfg-mc-gamemode').value = mcSettings.gamemode || 'survival';
    if (document.getElementById('cfg-mc-difficulty')) document.getElementById('cfg-mc-difficulty').value = mcSettings.difficulty || 'normal';
    if (document.getElementById('cfg-mc-maxplayers')) document.getElementById('cfg-mc-maxplayers').value = mcSettings.maxPlayers || 20;
  }

  document.getElementById('btn-save-mc-config')?.addEventListener('click', async () => {
    const newTiktokUser = document.getElementById('cfg-tiktok-user').value.trim();
    const newMcUsername = document.getElementById('cfg-mc-username').value.trim();
    const newMcPort = document.getElementById('cfg-mc-port').value;
    const newGamemode = document.getElementById('cfg-mc-gamemode').value;
    const newDifficulty = document.getElementById('cfg-mc-difficulty').value;
    const newMaxPlayers = parseInt(document.getElementById('cfg-mc-maxplayers').value) || 20;

    // Guardar en config general
    await window.api.config.set('tiktokUsername', newTiktokUser);
    await window.api.config.set('streamerMcName', newMcUsername);
    await window.api.config.set('mcPort', newMcPort);
    
    // Guardar en settings de Minecraft (server.properties)
    await window.api.minecraft.saveSettings({
      port: newMcPort,
      gamemode: newGamemode,
      difficulty: newDifficulty,
      maxPlayers: newMaxPlayers
    });

    alert('Configuración de Minecraft guardada y aplicada.');
  });
}

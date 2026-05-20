const { ipcMain, shell } = require('electron');

module.exports = function registerMinecraftIPC(minecraftServer, rconClient, store, getMainWindow) {
  ipcMain.handle('mc:start', async () => {
    try {
      await minecraftServer.start((line) => {
        const mainWindow = getMainWindow();
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('mc:log', line);
        }
      });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  });

  ipcMain.handle('mc:stop', async () => {
    await minecraftServer.stop();
    return { success: true };
  });

  ipcMain.handle('mc:status', () => minecraftServer.getStatus());

  ipcMain.handle('mc:command', async (_, cmd) => {
    try {
      const mainWindow = getMainWindow();
      if (mainWindow) mainWindow.webContents.send('mc:log', `> ${cmd}`);
      const result = await rconClient.send(cmd);
      return { success: true, result };
    } catch (err) {
      return { success: false, error: err.message };
    }
  });

  ipcMain.handle('mc:open-folder', () => {
    shell.openPath(minecraftServer.getServerPath());
  });

  ipcMain.handle('mc:open-plugins', () => {
    const pluginsPath = require('path').join(minecraftServer.getServerPath(), 'plugins');
    shell.openPath(pluginsPath);
  });

  ipcMain.handle('mc:get-settings', () => minecraftServer.getSettings());
  ipcMain.handle('mc:save-settings', async (_, settings) => minecraftServer.saveSettings(settings));
  ipcMain.handle('mc:check-plugin', (_, name) => minecraftServer.checkPlugin(name));
  ipcMain.handle('mc:install-plugin', async (_, name) => minecraftServer.installPlugin(name));

  ipcMain.handle('mc:test-event', async (_, evt) => {
    try {
      if (!evt.actions) return { success: true };
      
      const repeat = parseInt(evt.repeat) || 1;
      const interval = parseInt(evt.interval) || 100;
      const delay = parseInt(evt.delay) || 0;
      const streamerName = store.get('streamerMcName', 'Streamer');
      const streamerSelector = streamerName;

      if (delay > 0) {
        await new Promise(r => setTimeout(r, delay));
      }

      for (let i = 0; i < repeat; i++) {
        for (const action of evt.actions) {
          if ((action.type === 'command' || action.type === 'minecraft_command') && action.command) {
            let cmd = action.command
              .replace(/{username}/gi, 'TestUser')
              .replace(/{nickname}/gi, 'TestUser')
              .replace(/{playername}/gi, streamerSelector)
              .replace(/{giftName}/gi, 'TestGift')
              .replace(/{amount}/gi, '1')
              .replace(/{coins}/gi, '10');

            // Soporte ultra-flexible para {random}
            cmd = cmd.replace(/{random[:\s]*(-?\d+)[,\s]+(-?\d+)}/gi, (match, min, max) => {
              const minNum = parseInt(min);
              const maxNum = parseInt(max);
              return Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
            });

            // Soporte para {fuse:X} a {Fuse:X}
            cmd = cmd.replace(/{fuse[:\s]*(\d+)}/gi, '{Fuse:$1}');

            // Limpiar saltos de línea y espacios extra
            cmd = cmd.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
            
            if (cmd.startsWith('/')) cmd = cmd.substring(1);
            if (rconClient.isConnected()) {
              const mainWindow = getMainWindow();
              if (mainWindow) mainWindow.webContents.send('mc:log', `> ${cmd}`);
              await rconClient.send(cmd);
            }
          } else if (action.type === 'summon_tnt') {
            const x = Math.floor(Math.random() * 5) - 2;
            const z = Math.floor(Math.random() * 5) - 2;
            const cmd = `execute at @a[name="${streamerName}",limit=1] run summon tnt ~${x} ~ ~${z} {Fuse:20}`;
            
            if (rconClient.isConnected()) {
              const mainWindow = getMainWindow();
              if (mainWindow) mainWindow.webContents.send('mc:log', `> ${cmd}`);
              await rconClient.send(cmd);
            }
          }
        }
        if (repeat > 1 && i < repeat - 1) {
          await new Promise(r => setTimeout(r, interval));
        }
      }
      return { success: true };
    } catch (err) {
      console.error('[TestEvent] Error:', err);
      return { success: false, error: err.message };
    }
  });
};

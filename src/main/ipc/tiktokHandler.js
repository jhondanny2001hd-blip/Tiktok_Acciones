const { ipcMain } = require('electron');

module.exports = function registerTikTokIPC(tiktokConnector, eventEngine, statsTracker, overlayServer, getMainWindow) {
  ipcMain.handle('tiktok:connect', async (_, username) => {
    try {
      statsTracker.reset(); // Reset counters when a new live starts
      await tiktokConnector.connect(username, (event) => {
        const mainWindow = getMainWindow();
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('tiktok:event', event);
        }
        eventEngine.process(event);
        statsTracker.update(event);
        overlayServer.broadcast(event);
      });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  });

  ipcMain.handle('tiktok:disconnect', async () => {
    tiktokConnector.disconnect();
    return { success: true };
  });

  ipcMain.handle('tiktok:status', () => {
    return tiktokConnector.getStatus();
  });

  ipcMain.handle('tiktok:get-gifts', async () => {
    try {
      const gifts = await tiktokConnector.getAvailableGifts();
      if (overlayServer && gifts && gifts.length > 0) {
        overlayServer.setGifts(gifts);
      }
      return gifts;
    } catch (err) {
      console.error('[TikTok] Error obteniendo regalos:', err);
      return [];
    }
  });

  ipcMain.handle('tiktok:simulate-event', async (_, event) => {
    const mainWindow = getMainWindow();
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('tiktok:event', event);
    }
    eventEngine.process(event);
    statsTracker.update(event);
    overlayServer.broadcast(event);
    return { success: true };
  });
};

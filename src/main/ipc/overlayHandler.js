const { ipcMain } = require('electron');

module.exports = function registerOverlayIPC(overlayServer) {
  ipcMain.handle('overlay:get-urls', () => overlayServer.getUrls());
};

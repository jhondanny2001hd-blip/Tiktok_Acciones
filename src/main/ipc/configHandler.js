const { ipcMain } = require('electron');

module.exports = function registerConfigIPC(store) {
  ipcMain.handle('config:get', (_, key) => store.get(key));
  ipcMain.handle('config:set', (_, key, value) => {
    store.set(key, value);
    return { success: true };
  });
};

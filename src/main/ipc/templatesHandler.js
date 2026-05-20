const { ipcMain } = require('electron');

module.exports = function registerTemplatesIPC(store, eventEngine) {
  ipcMain.handle('templates:list', () => store.get('templates', []));

  ipcMain.handle('templates:save', (_, templates) => {
    store.set('templates', templates);
    const activeId = store.get('activeTemplateId', null);
    if (activeId) {
      eventEngine.loadTemplate(activeId);
    }
    return { success: true };
  });

  ipcMain.handle('templates:active', () => store.get('activeTemplateId', null));
  ipcMain.handle('templates:set-active', (_, id) => {
    store.set('activeTemplateId', id);
    eventEngine.loadTemplate(id);
    return { success: true };
  });
};

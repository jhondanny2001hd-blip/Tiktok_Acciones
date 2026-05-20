const { ipcMain } = require('electron');

module.exports = function registerStatsIPC(statsTracker, overlayServer) {
  ipcMain.handle('stats:get', () => statsTracker.getAll());
  
  ipcMain.handle('stats:reset', () => {
    statsTracker.reset();
    return { success: true };
  });
  
  ipcMain.handle('stats:set-wins', (_, wins) => {
    statsTracker.setWins(wins);
    overlayServer.broadcast({ type: 'wins_update', data: statsTracker.getAll() });
    return { success: true };
  });
  
  ipcMain.handle('stats:set-win-goal', (_, goal) => {
    statsTracker.setWinGoal(goal);
    return { success: true };
  });
};

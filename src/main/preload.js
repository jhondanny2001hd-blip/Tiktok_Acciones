const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  // TikTok
  tiktok: {
    connect: (username) => ipcRenderer.invoke('tiktok:connect', username),
    disconnect: () => ipcRenderer.invoke('tiktok:disconnect'),
    status: () => ipcRenderer.invoke('tiktok:status'),
    getGifts: () => ipcRenderer.invoke('tiktok:get-gifts'),
    simulateEvent: (event) => ipcRenderer.invoke('tiktok:simulate-event', event),
    onEvent: (cb) => ipcRenderer.on('tiktok:event', (_, data) => cb(data)),
    offEvent: () => ipcRenderer.removeAllListeners('tiktok:event'),
  },

  // Minecraft Server
  minecraft: {
    start: () => ipcRenderer.invoke('mc:start'),
    stop: () => ipcRenderer.invoke('mc:stop'),
    status: () => ipcRenderer.invoke('mc:status'),
    command: (cmd) => ipcRenderer.invoke('mc:command', cmd),
    openFolder: () => ipcRenderer.invoke('mc:open-folder'),
    openPluginsFolder: () => ipcRenderer.invoke('mc:open-plugins'),
    getSettings: () => ipcRenderer.invoke('mc:get-settings'),
    saveSettings: (s) => ipcRenderer.invoke('mc:save-settings', s),
    checkPlugin: (name) => ipcRenderer.invoke('mc:check-plugin', name),
    installPlugin: (name) => ipcRenderer.invoke('mc:install-plugin', name),
    testEvent: (eventObj) => ipcRenderer.invoke('mc:test-event', eventObj),
    onLog: (cb) => ipcRenderer.on('mc:log', (_, line) => cb(line)),
    offLog: () => ipcRenderer.removeAllListeners('mc:log'),
  },

  // Audio Files
  audio: {
    getFiles: () => ipcRenderer.invoke('audio:get-files'),
  },

  // Image Files
  images: {
    getFiles: () => ipcRenderer.invoke('images:get-files'),
    openFolder: () => ipcRenderer.invoke('images:open-folder'),
  },

  // Template Icons
  icons: {
    getFiles: () => ipcRenderer.invoke('icons:get-files'),
    openFolder: () => ipcRenderer.invoke('icons:open-folder'),
  },

  // Templates
  templates: {
    list: () => ipcRenderer.invoke('templates:list'),
    save: (templates) => ipcRenderer.invoke('templates:save', templates),
    getActive: () => ipcRenderer.invoke('templates:active'),
    setActive: (id) => ipcRenderer.invoke('templates:set-active', id),
  },

  // Stats
  stats: {
    get: () => ipcRenderer.invoke('stats:get'),
    reset: () => ipcRenderer.invoke('stats:reset'),
    setWins: (wins) => ipcRenderer.invoke('stats:set-wins', wins),
    setWinGoal: (goal) => ipcRenderer.invoke('stats:set-win-goal', goal),
    onWinsChanged: (cb) => ipcRenderer.on('wins:changed', (_, wins) => cb(wins)),
  },

  // Overlays
  overlay: {
    getUrls: () => ipcRenderer.invoke('overlay:get-urls'),
  },

  // Config general
  config: {
    get: (key) => ipcRenderer.invoke('config:get', key),
    set: (key, value) => ipcRenderer.invoke('config:set', key, value),
  },
});

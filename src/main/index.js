const { app, BrowserWindow } = require('electron');
const path = require('path');
const Store = require('electron-store');
const TikTokConnector = require('../tiktok/connector');
const MinecraftServer = require('../minecraft/server');
const RconClient = require('../minecraft/rcon');
const EventEngine = require('../events/engine');
const OverlayServer = require('../overlays/server');
const StatsTracker = require('../stats/tracker');

// IPC Handlers
const registerTikTokIPC = require('./ipc/tiktokHandler');
const registerMinecraftIPC = require('./ipc/minecraftHandler');
const registerTemplatesIPC = require('./ipc/templatesHandler');
const registerStatsIPC = require('./ipc/statsHandler');
const registerOverlayIPC = require('./ipc/overlayHandler');
const registerConfigIPC = require('./ipc/configHandler');

const store = new Store();
let mainWindow;
let tiktokConnector;
let minecraftServer;
let rconClient;
let eventEngine;
let overlayServer;
let statsTracker;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 900,
    minWidth: 1440,
    minHeight: 800,
    resizable: true,
    maximizable: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    frame: true,
    icon: path.join(__dirname, '..', '..', 'assets', 'icon.png'),
    backgroundColor: '#121212',
    show: false,
  });

  mainWindow.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(() => {
  // Setup default resources (images, audios) from the app package to userData if they don't exist
  const fs = require('fs');
  function copyDefaultResources() {
    const userData = app.getPath('userData');
    ['images', 'audios'].forEach(folder => {
      const userFolder = path.join(userData, folder);
      if (!fs.existsSync(userFolder)) fs.mkdirSync(userFolder, { recursive: true });
      
      const appFolder = path.join(__dirname, '..', '..', 'assets', 'defaults', folder);
      if (fs.existsSync(appFolder)) {
        fs.readdirSync(appFolder).forEach(file => {
          const destFile = path.join(userFolder, file);
          if (!fs.existsSync(destFile)) {
            fs.copyFileSync(path.join(appFolder, file), destFile);
          }
        });
      }
    });
  }
  copyDefaultResources();

  // Inicializar módulos
  statsTracker = new StatsTracker(store);
  rconClient = new RconClient();
  minecraftServer = new MinecraftServer(store, rconClient);
  tiktokConnector = new TikTokConnector();
  eventEngine = new EventEngine(store, rconClient, statsTracker);
  overlayServer = new OverlayServer(statsTracker, store);

  // Iniciar servidor de overlays en localhost:3001
  overlayServer.start(3001);

  createWindow();
  setupIPC();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  // Detener servidor Minecraft si está corriendo
  if (minecraftServer) minecraftServer.stop();
  if (overlayServer) overlayServer.stop();
  if (app.platform !== 'darwin') app.quit();
});

function setupIPC() {
  const getMainWindow = () => mainWindow;

  registerTikTokIPC(tiktokConnector, eventEngine, statsTracker, overlayServer, getMainWindow);
  registerMinecraftIPC(minecraftServer, rconClient, store, getMainWindow);
  registerTemplatesIPC(store, eventEngine);
  registerStatsIPC(statsTracker, overlayServer);
  registerOverlayIPC(overlayServer);
  registerConfigIPC(store);

  // Audio files IPC
  const fs = require('fs');
  const path = require('path');
  const { ipcMain } = require('electron');
  
  ipcMain.handle('audio:get-files', async () => {
    const { app } = require('electron');
    const audiosDir = path.join(app.getPath('userData'), 'audios');
    if (!fs.existsSync(audiosDir)) {
      fs.mkdirSync(audiosDir, { recursive: true });
    }
    try {
      const files = fs.readdirSync(audiosDir);
      return files.filter(f => f.toLowerCase().endsWith('.mp3') || f.toLowerCase().endsWith('.wav'));
    } catch(e) {
      console.error(e);
      return [];
    }
  });

  ipcMain.handle('images:get-files', async () => {
    const { app } = require('electron');
    const imagesDir = path.join(app.getPath('userData'), 'images');
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }
    try {
      const files = fs.readdirSync(imagesDir);
      return files.filter(f => f.toLowerCase().match(/\.(png|jpg|jpeg|gif|webp)$/));
    } catch(e) {
      console.error(e);
      return [];
    }
  });

  ipcMain.handle('images:open-folder', async () => {
    const { shell, app } = require('electron');
    const imagesDir = path.join(app.getPath('userData'), 'images');
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }
    await shell.openPath(imagesDir);
  });

  // Template Icons files IPC
  ipcMain.handle('icons:get-files', async () => {
    const { app } = require('electron');
    const iconsDir = path.join(app.getPath('userData'), 'template_icons');
    if (!fs.existsSync(iconsDir)) {
      fs.mkdirSync(iconsDir, { recursive: true });
    }
    try {
      const files = fs.readdirSync(iconsDir);
      return files.filter(f => f.toLowerCase().match(/\.(png|jpg|jpeg|gif|webp)$/));
    } catch(e) {
      console.error(e);
      return [];
    }
  });

  ipcMain.handle('icons:open-folder', async () => {
    const { shell, app } = require('electron');
    const iconsDir = path.join(app.getPath('userData'), 'template_icons');
    if (!fs.existsSync(iconsDir)) {
      fs.mkdirSync(iconsDir, { recursive: true });
    }
    await shell.openPath(iconsDir);
  });
}

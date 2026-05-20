const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const https = require('https');

const PAPERMC_VERSION = '1.21';
const PAPERMC_BUILD = '130';
const PAPERMC_URL = `https://api.papermc.io/v2/projects/paper/versions/${PAPERMC_VERSION}/builds/${PAPERMC_BUILD}/downloads/paper-${PAPERMC_VERSION}-${PAPERMC_BUILD}.jar`;
const RCON_PASSWORD = 's2eRconPass2024!';
const RCON_PORT = 25575;

class MinecraftServer {
  constructor(store, rconClient) {
    this.store = store;
    this.rconClient = rconClient;
    this.process = null;
    this.running = false;
    this.serverPath = path.join(require('electron').app.getPath('userData'), 'minecraft-server');
    this.logCallback = null;
  }

  getServerPath() {
    return this.serverPath;
  }

  async start(logCallback) {
    if (this.running) throw new Error('El servidor ya está corriendo');
    this.logCallback = logCallback;

    // Crear directorio si no existe
    if (!fs.existsSync(this.serverPath)) {
      fs.mkdirSync(this.serverPath, { recursive: true });
    }

    const jarPath = path.join(this.serverPath, 'paper.jar');

    // Descargar PaperMC si no existe
    if (!fs.existsSync(jarPath)) {
      this._log('📥 Descargando PaperMC 1.21...');
      await this._downloadPaperMC(jarPath);
      this._log('✅ PaperMC descargado correctamente');
    }

    // Aceptar EULA automáticamente
    const eulaPath = path.join(this.serverPath, 'eula.txt');
    if (!fs.existsSync(eulaPath)) {
      fs.writeFileSync(eulaPath, 'eula=true\n');
    }

    // Escribir/actualizar server.properties
    this._writeServerProperties();

    // Encontrar Java
    const javaPath = this._findJava();
    this._log(`☕ Usando Java: ${javaPath}`);

    const settings = this.getSettings();
    const xmx = settings.xmx || '2G';
    const xms = settings.xms || '512M';

    const jvmArgs = [
      `-Xmx${xmx}`, `-Xms${xms}`,
      '-XX:+UseG1GC',
      '-XX:+ParallelRefProcEnabled',
      '-XX:MaxGCPauseMillis=200',
      '-jar', 'paper.jar',
      '--nogui',
    ];

    this._log('🚀 Iniciando servidor Minecraft...');
    this.process = spawn(javaPath, jvmArgs, {
      cwd: this.serverPath,
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    this.process.stdout.on('data', (data) => {
      const output = data.toString();
      const lines = output.split('\n').filter(l => l.trim());
      lines.forEach(line => {
        this._log(line);
        if (line.includes('Done') || line.includes('For help, type')) {
          this.running = true;
          setTimeout(() => this._connectRcon(), 2000);
        }
      });
    });

    this.process.stderr.on('data', (data) => {
      this._log('[ERR] ' + data.toString());
    });

    this.process.on('close', (code) => {
      this.running = false;
      this._log(`⛔ Servidor detenido (código ${code})`);
    });

    // Esperar a que esté listo
    await this._waitForReady();
  }

  _waitForReady() {
    return new Promise((resolve) => {
      const check = setInterval(() => {
        if (this.running) {
          clearInterval(check);
          resolve();
        }
      }, 500);
      // Timeout de 60 segundos
      setTimeout(() => {
        clearInterval(check);
        this.running = true; // Asumir que está listo aunque no detectemos el mensaje
        resolve();
      }, 60000);
    });
  }

  async _connectRcon() {
    try {
      await this.rconClient.connect('127.0.0.1', RCON_PORT, RCON_PASSWORD);
      this._log('🔗 RCON conectado correctamente');
    } catch (err) {
      this._log(`⚠️ RCON no pudo conectar: ${err.message}. Reintentando...`);
      setTimeout(() => this._connectRcon(), 3000);
    }
  }

  async stop() {
    if (!this.running) return;
    try {
      if (this.rconClient.isConnected()) {
        await this.rconClient.send('stop');
        this.rconClient.disconnect();
      } else if (this.process) {
        this.process.stdin.write('stop\n');
      }
    } catch (e) {
      if (this.process) this.process.kill();
    }
    this.running = false;
  }

  _writeServerProperties() {
    const propsPath = path.join(this.serverPath, 'server.properties');
    const settings = this.store.get('serverSettings', {});

    let currentProps = {};
    if (fs.existsSync(propsPath)) {
      const lines = fs.readFileSync(propsPath, 'utf8').split('\n');
      for (const line of lines) {
        if (line.trim() && !line.startsWith('#')) {
          const [k, ...v] = line.split('=');
          if (k) currentProps[k.trim()] = v.join('=').trim();
        }
      }
    }

    // Default basic values if the file doesn't exist
    const defaults = {
      'online-mode': 'false',
      'broadcast-rcon-to-ops': 'false',
      'motd': '§6TikTok Live Interactive Server',
      'allow-flight': 'true',
      'spawn-protection': '0',
    };

    // Apply UI settings or defaults
    currentProps['server-port'] = settings.port || currentProps['server-port'] || 25565;
    currentProps['max-players'] = settings.maxPlayers || currentProps['max-players'] || 20;
    currentProps['gamemode'] = settings.gamemode || currentProps['gamemode'] || 'survival';
    currentProps['difficulty'] = settings.difficulty || currentProps['difficulty'] || 'normal';
    currentProps['level-name'] = settings.levelName || settings.worldName || currentProps['level-name'] || 'world';

    // Enforce RCON for the app to work
    currentProps['enable-rcon'] = 'true';
    currentProps['rcon.port'] = RCON_PORT;
    currentProps['rcon.password'] = RCON_PASSWORD;

    // Apply any missing defaults
    for (const [k, v] of Object.entries(defaults)) {
      if (currentProps[k] === undefined) {
        currentProps[k] = v;
      }
    }

    let content = '#Minecraft server properties\n';
    for (const [key, val] of Object.entries(currentProps)) {
      content += `${key}=${val}\n`;
    }
    fs.writeFileSync(propsPath, content);
  }

  _findJava() {
    // Buscar Java 21 en ubicaciones comunes de Windows
    const candidates = [
      'C:\\Program Files\\Eclipse Adoptium\\jdk-21.0.11.10-hotspot\\bin\\java.exe',
      'C:\\Program Files\\Microsoft\\jdk-21.0.3.9-hotspot\\bin\\java.exe',
      'C:\\Program Files\\Java\\jdk-21\\bin\\java.exe',
      process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin', 'java.exe') : null,
      'java', // fallback al PATH
    ].filter(Boolean);

    for (const candidate of candidates) {
      if (candidate === 'java') return 'java';
      if (fs.existsSync(candidate)) return candidate;
    }

    return 'java'; // usar del PATH
  }

  _downloadPaperMC(destPath) {
    return new Promise((resolve, reject) => {
      const file = fs.createWriteStream(destPath);
      const request = (url, redirects = 0) => {
        if (redirects > 5) return reject(new Error('Demasiadas redirecciones'));
        https.get(url, (res) => {
          if (res.statusCode === 302 || res.statusCode === 301) {
            return request(res.headers.location, redirects + 1);
          }
          if (res.statusCode !== 200) {
            return reject(new Error(`HTTP ${res.statusCode}`));
          }
          res.pipe(file);
          file.on('finish', () => {
            file.close();
            resolve();
          });
        }).on('error', reject);
      };
      request(PAPERMC_URL);
    });
  }

  _log(line) {
    if (this.logCallback) this.logCallback(line);
  }

  getStatus() {
    return {
      running: this.running,
      version: PAPERMC_VERSION,
      ip: '127.0.0.1',
      port: this.store.get('serverSettings.port', 25565),
      rconConnected: this.rconClient.isConnected(),
    };
  }

  getSettings() {
    return this.store.get('serverSettings', {
      port: 25565,
      maxPlayers: 20,
      gamemode: 'survival',
      difficulty: 'normal',
      worldName: 'world',
      levelName: 'world',
      xmx: '2G',
      xms: '512M'
    });
  }

  saveSettings(newSettings) {
    const current = this.getSettings();
    this.store.set('serverSettings', { ...current, ...newSettings });
    if (!this.running) {
      this._writeServerProperties();
    }
    return { success: true };
  }

  checkPlugin(pluginName) {
    const pluginPath = path.join(this.serverPath, 'plugins', `${pluginName}.jar`);
    return fs.existsSync(pluginPath);
  }

  async installPlugin(pluginName) {
    const targetPath = path.join(this.serverPath, 'plugins', `${pluginName}.jar`);
    if (fs.existsSync(targetPath)) return { success: true, message: 'Ya instalado' };

    // Intentar buscar en rutas comunes de StreamToEarn como respaldo
    const commonPaths = [
      'C:\\minecraft-server\\plugins',
      path.join(process.env.APPDATA, 'StreamToEarn', 'plugins'),
      path.join(process.env.LOCALAPPDATA, 'StreamToEarn', 'plugins')
    ];

    for (const p of commonPaths) {
      const source = path.join(p, `${pluginName}.jar`);
      if (fs.existsSync(source)) {
        if (!fs.existsSync(path.dirname(targetPath))) {
          fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        }
        fs.copyFileSync(source, targetPath);
        return { success: true, message: 'Instalado desde fuente local' };
      }
    }

    return { success: false, message: 'Plugin no encontrado localmente' };
  }
}

module.exports = MinecraftServer;

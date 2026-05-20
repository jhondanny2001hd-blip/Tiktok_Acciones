/**
 * Motor de Eventos — TikTok → Minecraft
 * Procesa cada evento de TikTok y ejecuta las acciones configuradas en la plantilla activa.
 */
class EventEngine {
  constructor(store, rconClient, statsTracker) {
    this.store = store;
    this.rconClient = rconClient;
    this.statsTracker = statsTracker;
    this.activeTemplate = null;
    this.cooldowns = new Map(); // eventKey → timestamp
    this.queue = [];
    this.processing = false;

    // Cargar plantilla activa
    const activeId = store.get('activeTemplateId', null);
    if (activeId) this.loadTemplate(activeId);
  }

  loadTemplate(templateId) {
    const templates = this.store.get('templates', []);
    this.activeTemplate = templates.find(t => t.id === templateId) || null;
    console.log('[Engine] Plantilla cargada:', this.activeTemplate?.name || 'ninguna');
  }

  /**
   * Procesar un evento entrante de TikTok
   */
  async process(event) {
    if (!this.activeTemplate) return;

    const rules = this.activeTemplate.events || [];

    for (const rule of rules) {
      if (rule.enabled === false) continue; 
      
      if (!this._matchesRule(event, rule)) continue;
      if (this._isOnCooldown(rule)) continue;

      this._setCooldown(rule);
      // Usamos await aquí para asegurar que la secuencia de repeticiones se complete
      await this._executeActions(event, rule);
    }
  }

  /**
   * Verificar si un evento coincide con una regla
   */
  _matchesRule(event, rule) {
    const triggerType = rule.trigger; // Es un string directamente: 'follow', 'gift', etc.

    switch (triggerType) {
      case 'follow':
        return event.type === 'follow';

      case 'like':
        return event.type === 'like' && event.totalLikeCount >= (parseInt(rule.minLikes) || 0);

      case 'gift':
        if (event.type !== 'gift') return false;
        // giftId puede venir como null para "cualquier regalo"
        if (rule.giftId && event.giftId !== rule.giftId && event.giftId != rule.giftId) return false;
        if (rule.minCoins && event.coins < parseInt(rule.minCoins)) return false;
        return true;

      case 'comment':
        if (event.type !== 'comment') return false;
        if (rule.keyword) {
          return event.comment.toLowerCase().includes(rule.keyword.toLowerCase());
        }
        return true;

      case 'share':
        return event.type === 'share';

      case 'subscribe':
        return event.type === 'subscribe';

      default:
        return false;
    }
  }

  /**
   * Ejecutar todas las acciones de una regla
   */
  async _executeActions(event, rule) {
    const actions = rule.actions || [];
    const repeat = parseInt(rule.repeat) || 1;
    const interval = parseInt(rule.interval) || 100;
    const delay = parseInt(rule.delay) || 0;

    // Retraso inicial si existe
    if (delay > 0) {
      await this._delay(delay);
    }

    for (let i = 0; i < repeat; i++) {
      for (const action of actions) {
        try {
          await this._runAction(event, action, rule);
        } catch (err) {
          console.error('[Engine] Error ejecutando acción:', err.message);
        }
      }
      
      // Si hay sonido configurado en la regla, lo enviamos al renderer (solo una vez o por cada repetición?)
      // Normalmente el sonido es por evento, no por repetición, pero aquí lo manejamos según lógica de StreamToEarn
      if (i === 0 && rule.sound) {
        this._playSound(rule.sound);
      }

      if (repeat > 1 && i < repeat - 1) {
        await this._delay(interval);
      }
    }
  }

  _playSound(soundFile) {
    // Buscar la ventana principal para enviar el evento
    const { BrowserWindow } = require('electron');
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      win.webContents.send('audio:play', soundFile);
    }
  }

  _notifyWinsChanged() {
    const { BrowserWindow } = require('electron');
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      win.webContents.send('wins:changed', this.statsTracker.wins);
    }
  }

  async _runAction(event, action, rule) {
    switch (action.type) {
      case 'command':
      case 'minecraft_command': {
        let cmd = this._interpolate(action.command, event, rule);
        
        // Eliminar '/' inicial si existe (RCON suele no necesitarlo)
        if (cmd.startsWith('/')) {
          cmd = cmd.substring(1);
        }

        if (this.rconClient.isConnected()) {
          await this.rconClient.send(cmd);
        } else {
          console.warn('[Engine] RCON no conectado, comando ignorado:', cmd);
        }
        break;
      }

      case 'summon_tnt': {
        const streamerName = this.store.get('streamerMcName', 'Streamer');
        const x = Math.floor(Math.random() * 5) - 2; // -2 a 2
        const z = Math.floor(Math.random() * 5) - 2; // -2 a 2
        const cmd = `execute at @a[name="${streamerName}",limit=1] run summon tnt ~${x} ~ ~${z} {Fuse:20}`;
        
        if (this.rconClient.isConnected()) {
          await this.rconClient.send(cmd);
        }
        break;
      }

      case 'add_win': {
        this.statsTracker.addWin();
        this._notifyWinsChanged();
        break;
      }

      case 'wins': {
        // action.operation: '+' (sumar) o '-' (restar)
        // action.amount: número de wins a modificar
        const amount = Math.abs(parseInt(action.amount) || 1);
        const delta  = (action.operation === '-') ? -amount : amount;
        this.statsTracker.modifyWins(delta);
        this._notifyWinsChanged();
        break;
      }


      // Soporte para bedrockbox si se usa el nombre antiguo
      case 'bedrockbox_tnt': {
        const cmd = `/bedrock tnt ${event.username}`;
        if (this.rconClient.isConnected()) await this.rconClient.send(cmd);
        break;
      }
    }
  }

  /**
   * Interpolar variables en el comando
   * Ej: "say Gracias {username}!" → "say Gracias Omodox!"
   */
  _interpolate(template, event, rule) {
    const streamerName = this.store.get('streamerMcName', 'Streamer');
    const streamerSelector = streamerName; // Volvemos al nombre puro como pidió el usuario
    
    let result = template
      .replace(/{username}/gi, event.username || '')
      .replace(/{nickname}/gi, event.nickname || event.username || '')
      .replace(/{playername}/gi, streamerSelector)
      .replace(/{amount}/gi, event.amount || 1)
      .replace(/{coins}/gi, event.coins || 0)
      .replace(/{giftName}/gi, event.giftName || '')
      .replace(/{comment}/gi, event.comment || '')
      .replace(/{likeCount}/gi, event.likeCount || 0)
      .replace(/{viewer_count}/gi, event.count || 0);

    // Soporte ultra-flexible para {random:-2 2}, {random: -2, 2}, etc.
    result = result.replace(/{random[:\s]*(-?\d+)[,\s]*(-?\d+)}/gi, (match, min, max) => {
      const minNum = parseInt(min);
      const maxNum = parseInt(max);
      return Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    });

    // Soporte para {fuse:X} a {Fuse:X}
    result = result.replace(/{fuse[:\s]*(\d+)}/gi, '{Fuse:$1}');

    // Limpiar saltos de línea y espacios extra
    return result.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  }

  _isOnCooldown(rule) {
    // Generar una clave única basada en el trigger si no hay ID
    const key = rule.id || `${rule.trigger}_${rule.giftId || ''}_${rule.keyword || ''}`;
    const cooldownMs = (parseInt(rule.cooldown) || 0) * 1000;
    if (cooldownMs === 0) return false;
    const lastExec = this.cooldowns.get(key) || 0;
    return (Date.now() - lastExec) < cooldownMs;
  }

  _setCooldown(rule) {
    const key = rule.id || `${rule.trigger}_${rule.giftId || ''}_${rule.keyword || ''}`;
    this.cooldowns.set(key, Date.now());
  }

  _delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = EventEngine;

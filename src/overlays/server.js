const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

class OverlayServer {
  constructor(statsTracker, store) {
    this.statsTracker = statsTracker;
    this.store = store;
    this.app = express();
    this.server = null;
    this.wss = null;
    this.port = 3001;
    this.clients = new Set();
    this.giftsCache = []; // Cache of TikTok gift catalog
  }

  setGifts(gifts) {
    this.giftsCache = gifts || [];
  }

  start(port = 3001) {
    this.port = port;
    const overlaysDir = path.join(__dirname);
    const rendererBlocksDir = path.join(__dirname, '..', 'renderer', 'assets', 'blocks');

    this.app.use(express.static(overlaysDir));
    this.app.use('/blocks', express.static(rendererBlocksDir));
    
    // Serve custom images
    const { app } = require('electron');
    const imagesDir = path.join(app.getPath('userData'), 'images');
    this.app.use('/images', express.static(imagesDir));

    // API REST para datos
    this.app.get('/api/stats', (req, res) => {
      res.json(this.statsTracker.getAll());
    });

    this.app.get('/api/top-gifters', (req, res) => {
      const limit = parseInt(req.query.limit) || 10;
      res.json(this.statsTracker.getTopGifters(limit));
    });

    this.app.get('/api/top-likers', (req, res) => {
      const limit = parseInt(req.query.limit) || 10;
      res.json(this.statsTracker.getTopLikers(limit));
    });

    this.app.get('/api/template', (req, res) => {
      const templates = this.store.get('templates', []);
      const activeId = req.query.id || this.store.get('activeTemplateId');
      const active = templates.find(t => t.id === activeId) || templates[0];
      res.json(active || { events: [] });
    });

    this.app.get('/api/gifts', (req, res) => {
      res.json(this.giftsCache);
    });

    this.server = http.createServer(this.app);

    // WebSocket para actualizaciones en tiempo real
    this.wss = new WebSocket.Server({ server: this.server });
    this.wss.on('connection', (ws) => {
      this.clients.add(ws);
      // Enviar estado actual al conectar
      ws.send(JSON.stringify({ type: 'init', data: this.statsTracker.getAll() }));
      ws.on('close', () => this.clients.delete(ws));
    });

    this.server.listen(port, '127.0.0.1', () => {
      console.log(`[Overlays] Servidor corriendo en http://127.0.0.1:${port}`);
    });
  }

  broadcast(event) {
    const msg = JSON.stringify({ type: 'event', event, data: this.statsTracker.getAll() });
    for (const client of this.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    }
  }

  getUrls() {
    const base = `http://localhost:${this.port}`;
    return {
      topCoins:    `${base}/top-coins.html`,
      topLikes:    `${base}/top-likes.html`,
      winFraction: `${base}/wins.html`,
      top12Grid:   `${base}/top-12-grid.html`,
      top8Grid:    `${base}/top-8-grid.html`,
      survival:    `${base}/survival.html`,
      chat:        `${base}/chat.html`,
      lastGift:    `${base}/last-gift.html`,
      legend:      `${base}/legend.html`,
      winsEvent:   `${base}/wins-event.html`,
      goal:        `${base}/goal.html`,
    };
  }

  stop() {
    if (this.server) this.server.close();
  }
}

module.exports = OverlayServer;

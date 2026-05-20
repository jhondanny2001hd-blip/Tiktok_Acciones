const { WebcastPushConnection } = require('tiktok-live-connector');

class TikTokConnector {
  constructor() {
    this.connection = null;
    this.username = null;
    this.connected = false;
    this.viewerCount = 0;
    this.callback = null;
  }

  async connect(username, eventCallback) {
    if (this.connected) await this.disconnect();

    this.username = username;
    this.callback = eventCallback;

    this.connection = new WebcastPushConnection(username, {
      processInitialData: true,
      enableExtendedGiftInfo: true,
      enableWebsocketUpgrade: true,
      requestPollingIntervalMs: 2000,
    });

    // ─── GIFT ─────────────────────────────────────────────────────
    this.connection.on('gift', (data) => {
      if (data.giftType === 1 && !data.repeatEnd) return; // streak gift no terminado
      this.emit({
        type: 'gift',
        username: data.uniqueId,
        nickname: data.nickname,
        profilePicture: data.profilePictureUrl,
        giftId: data.giftId,
        giftName: data.giftName,
        giftImage: data.giftPictureUrl,
        coins: data.diamondCount,
        amount: data.repeatCount || 1,
        timestamp: Date.now(),
      });
    });

    // ─── LIKE ─────────────────────────────────────────────────────
    this.connection.on('like', (data) => {
      this.emit({
        type: 'like',
        username: data.uniqueId,
        nickname: data.nickname,
        profilePicture: data.profilePictureUrl,
        likeCount: data.likeCount,
        totalLikeCount: data.totalLikeCount,
        timestamp: Date.now(),
      });
    });

    // ─── FOLLOW ───────────────────────────────────────────────────
    this.connection.on('follow', (data) => {
      this.emit({
        type: 'follow',
        username: data.uniqueId,
        nickname: data.nickname,
        profilePicture: data.profilePictureUrl,
        timestamp: Date.now(),
      });
    });

    // ─── COMMENT ──────────────────────────────────────────────────
    this.connection.on('chat', (data) => {
      this.emit({
        type: 'comment',
        username: data.uniqueId,
        nickname: data.nickname,
        profilePicture: data.profilePictureUrl,
        comment: data.comment,
        isModerator: data.isModerator,
        subscriber: data.isSubscriber,
        followRole: data.followRole,
        timestamp: Date.now(),
      });
    });

    // ─── SHARE ────────────────────────────────────────────────────
    this.connection.on('share', (data) => {
      this.emit({
        type: 'share',
        username: data.uniqueId,
        nickname: data.nickname,
        profilePicture: data.profilePictureUrl,
        timestamp: Date.now(),
      });
    });

    // ─── SUBSCRIBE ────────────────────────────────────────────────
    this.connection.on('subscribe', (data) => {
      this.emit({
        type: 'subscribe',
        username: data.uniqueId,
        nickname: data.nickname,
        profilePicture: data.profilePictureUrl,
        timestamp: Date.now(),
      });
    });

    // ─── VIEWERS ──────────────────────────────────────────────────
    this.connection.on('roomUser', (data) => {
      this.viewerCount = data.viewerCount;
      this.emit({
        type: 'viewers',
        count: data.viewerCount,
        timestamp: Date.now(),
      });
    });

    // ─── CONNECTION EVENTS ────────────────────────────────────────
    this.connection.on('connected', () => {
      this.connected = true;
      console.log(`[TikTok] Conectado a @${username}`);
    });

    this.connection.on('disconnected', () => {
      this.connected = false;
      console.log('[TikTok] Desconectado');
    });

    this.connection.on('error', (err) => {
      console.error('[TikTok] Error:', err);
    });

    await this.connection.connect();
    this.connected = true;
  }

  emit(event) {
    if (this.callback) this.callback(event);
  }

  async disconnect() {
    if (this.connection) {
      this.connection.disconnect();
      this.connection = null;
    }
    this.connected = false;
    this.username = null;
  }

  async getAvailableGifts() {
    if (this.connection) {
      return await this.connection.getAvailableGifts();
    }
    // Si no estamos conectados, creamos una conexión temporal solo para obtener la lista
    const tempConn = new WebcastPushConnection('tiktok');
    return await tempConn.getAvailableGifts();
  }

  getStatus() {
    return {
      connected: this.connected,
      username: this.username,
      viewerCount: this.viewerCount,
    };
  }
}

module.exports = TikTokConnector;

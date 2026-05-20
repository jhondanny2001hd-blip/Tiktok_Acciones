const net = require('net');

const RCON_PACKET_TYPE = {
  AUTH: 3,
  AUTH_RESPONSE: 2,
  COMMAND: 2,
  RESPONSE: 0,
};

class RconClient {
  constructor() {
    this.socket = null;
    this.connected = false;
    this.host = '127.0.0.1';
    this.port = 25575;
    this.password = 's2epass';
    this.requestId = 1;
    this.pendingRequests = new Map();
    this.buffer = Buffer.alloc(0);
  }

  async connect(host, port, password) {
    this.host = host || this.host;
    this.port = port || this.port;
    this.password = password || this.password;

    return new Promise((resolve, reject) => {
      this.socket = new net.Socket();

      let timeoutId;

      this.socket.on('data', (data) => this._handleData(data));
      this.socket.on('error', (err) => {
        this.connected = false;
        if (timeoutId) {
          clearTimeout(timeoutId);
          reject(err);
        }
      });
      this.socket.on('close', () => {
        this.connected = false;
        console.log('[RCON] Desconectado');
      });

      this.socket.connect(this.port, this.host, async () => {
        try {
          await this._authenticate();
          clearTimeout(timeoutId);
          this.connected = true;
          console.log('[RCON] Conectado y autenticado');
          resolve();
        } catch (err) {
          clearTimeout(timeoutId);
          reject(err);
        }
      });

      timeoutId = setTimeout(() => reject(new Error('RCON timeout de conexión')), 5000);
    });
  }

  _authenticate() {
    return this._sendPacket(RCON_PACKET_TYPE.AUTH, this.password, true);
  }

  async send(command) {
    if (!this.connected) {
      throw new Error('RCON no conectado');
    }
    return this._sendPacket(RCON_PACKET_TYPE.COMMAND, command);
  }

  _sendPacket(type, payload, isAuth = false) {
    return new Promise((resolve, reject) => {
      const id = this.requestId++;
      const payloadBuf = Buffer.from(payload, 'utf8');
      const packet = Buffer.alloc(14 + payloadBuf.length);

      packet.writeInt32LE(10 + payloadBuf.length, 0); // length
      packet.writeInt32LE(id, 4);                      // id
      packet.writeInt32LE(type, 8);                    // type
      payloadBuf.copy(packet, 12);
      packet.writeInt8(0, 12 + payloadBuf.length);     // pad
      packet.writeInt8(0, 13 + payloadBuf.length);     // pad

      this.pendingRequests.set(id, { resolve, reject, isAuth });

      if (this.socket && !this.socket.destroyed) {
        this.socket.write(packet);
      } else {
        reject(new Error('Socket cerrado'));
      }

      setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          reject(new Error('RCON timeout de comando'));
        }
      }, 5000);
    });
  }

  _handleData(data) {
    this.buffer = Buffer.concat([this.buffer, data]);

    while (this.buffer.length >= 4) {
      const length = this.buffer.readInt32LE(0);
      if (this.buffer.length < length + 4) break;

      const id = this.buffer.readInt32LE(4);
      const type = this.buffer.readInt32LE(8);
      const payload = this.buffer.slice(12, length + 2).toString('utf8').replace(/\0/g, '');

      this.buffer = this.buffer.slice(length + 4);

      if (id === -1) {
        // Auth failed
        for (const [reqId, pending] of this.pendingRequests.entries()) {
          if (pending.isAuth) {
            this.pendingRequests.delete(reqId);
            pending.reject(new Error('Contraseña RCON incorrecta'));
          }
        }
        continue;
      }

      const pending = this.pendingRequests.get(id);
      if (pending) {
        this.pendingRequests.delete(id);
        pending.resolve(payload);
      }
    }
  }

  async reconnect() {
    if (this.socket) {
      this.socket.destroy();
    }
    await new Promise(r => setTimeout(r, 1000));
    await this.connect(this.host, this.port, this.password);
  }

  disconnect() {
    if (this.socket) {
      this.socket.destroy();
      this.socket = null;
    }
    this.connected = false;
  }

  isConnected() {
    return this.connected;
  }
}

module.exports = RconClient;

class OverlayClient {
  constructor() {
    this.ws = new WebSocket('ws://' + window.location.host);
    this.init();
  }

  init() {
    this.ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'init' || msg.type === 'event' || msg.type === 'wins_update') {
          if (typeof window.updateUI === 'function') {
            window.updateUI(msg.data);
          }
        }
      } catch (err) {
        console.error('Error parsing overlay data:', err);
      }
    };
    
    this.ws.onclose = () => {
      console.log('Desconectado. Reintentando en 3s...');
      setTimeout(() => {
        this.ws = new WebSocket('ws://' + window.location.host);
        this.init();
      }, 3000);
    };
  }
}

// Iniciar cliente globalmente
window.overlayClient = new OverlayClient();

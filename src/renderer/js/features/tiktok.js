export function initTikTokControls() {
  const btnConnect = document.getElementById('btn-tiktok-connect');
  const usernameInput = document.getElementById('tiktok-username');
  const statusText = document.getElementById('tiktok-status-text');
  const statusDot = document.getElementById('tiktok-dot');
  let isConnected = false;

  btnConnect.addEventListener('click', async () => {
    if (!isConnected) {
      const username = usernameInput.value.trim();
      if (!username) return alert('Ingresa un usuario');
      
      document.getElementById('tiktok-btn-text').innerText = 'Conectando...';
      const res = await window.api.tiktok.connect(username);
      
      if (res.success) {
        isConnected = true;
        document.getElementById('tiktok-btn-text').innerText = 'Desconectar';
        btnConnect.classList.replace('btn-tiktok', 'btn-danger');
        statusText.innerText = `Conectado a @${username}`;
        statusDot.style.background = '#00ff00';
        statusDot.style.boxShadow = '0 0 8px #00ff00';
      } else {
        document.getElementById('tiktok-btn-text').innerText = 'Conectar';
        alert('Error: ' + res.error);
      }
    } else {
      await window.api.tiktok.disconnect();
      isConnected = false;
      document.getElementById('tiktok-btn-text').innerText = 'Conectar';
      btnConnect.classList.replace('btn-danger', 'btn-tiktok');
      statusText.innerText = 'Desconectado';
      statusDot.style.background = '#ff4444';
      statusDot.style.boxShadow = 'none';
    }
  });

  // Simulador de eventos
  document.querySelectorAll('.btn-simulate').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const type = e.currentTarget.dataset.type;
      
      if (type === 'gift') {
        openSimGiftSelector();
        return;
      }

      if (type === 'like') {
        const count = prompt('¿Cuántos likes quieres simular?', '100');
        if (!count) return;
        await window.api.tiktok.simulateEvent({
          type: 'like',
          nickname: 'SimuladorUser',
          likeCount: parseInt(count),
          totalLikeCount: parseInt(count)
        });
        return;
      }

      await window.api.tiktok.simulateEvent({
        type: type,
        nickname: 'SimuladorUser'
      });
    });
  });

  // Modal de Simulación de Regalos
  const modal = document.getElementById('modal-sim-gift');
  const closeBtn = document.getElementById('sim-gift-close');
  const searchInput = document.getElementById('sim-gift-search');
  const list = document.getElementById('sim-gift-list');

  closeBtn?.addEventListener('click', () => modal.style.display = 'none');

  async function openSimGiftSelector() {
    modal.style.display = 'flex';
    const gifts = await window.api.tiktok.getGifts();
    renderSimGifts(gifts);

    searchInput.oninput = () => {
      const query = searchInput.value.toLowerCase();
      const filtered = gifts.filter(g => g.name.toLowerCase().includes(query));
      renderSimGifts(filtered);
    };
  }

  function renderSimGifts(gifts) {
    list.innerHTML = gifts.map(gift => {
      const imgUrl = gift.image?.url_list?.[0] || gift.image_url || '';
      return `
        <div class="gift-item" style="cursor:pointer; padding:10px; border-radius:8px; background:rgba(255,255,255,0.05); text-align:center; transition:0.2s" data-id="${gift.id}" data-name="${gift.name}" data-coins="${gift.diamond_count}" data-image="${imgUrl}">
          <img src="${imgUrl}" style="width:40px; height:40px; margin-bottom:5px; object-fit:contain;" />
          <div style="font-size:10px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${gift.name}</div>
          <div style="font-size:9px; color:var(--primary)">${gift.diamond_count} 💎</div>
        </div>
      `;
    }).join('');

    list.querySelectorAll('.gift-item').forEach(item => {
      item.onclick = async () => {
        const gift = item.dataset;
        await window.api.tiktok.simulateEvent({
          type: 'gift',
          nickname: 'SimuladorUser',
          giftId: gift.id,
          giftName: gift.name,
          giftImage: gift.image,
          amount: 1,
          coins: parseInt(gift.coins),
          repeatCount: 1
        });
        modal.style.display = 'none';
      };
    });
  }
}

export function appendLiveFeed(event) {
  const feed = document.getElementById('live-feed');
  const empty = feed.querySelector('.empty-state');
  if (empty) empty.style.display = 'none';

  const div = document.createElement('div');
  div.className = 'feed-item';
  div.style.padding = '8px';
  div.style.borderBottom = '1px solid var(--border)';
  div.style.display = 'flex';
  div.style.alignItems = 'center';
  div.style.gap = '10px';

  let icon = '💬';
  let text = '';
  
  if (event.type === 'gift') { icon = '🎁'; text = `<b>${event.nickname}</b> envió ${event.amount}x ${event.giftName} (${event.coins * event.amount} coins)`; }
  else if (event.type === 'like') { icon = '❤️'; text = `<b>${event.nickname}</b> envió ${event.likeCount} likes!`; }
  else if (event.type === 'follow') { icon = '👤'; text = `<b>${event.nickname}</b> empezó a seguirte!`; }
  else if (event.type === 'comment') { icon = '💬'; text = `<b>${event.nickname}</b>: ${event.comment}`; }
  else if (event.type === 'share') { icon = '📤'; text = `<b>${event.nickname}</b> compartió el live!`; }
  else if (event.type === 'join') { icon = '👋'; text = `<b>${event.nickname}</b> se unió al live.`; }

  div.innerHTML = `<span style="font-size: 1.2em;">${icon}</span> <span>${text}</span>`;
  
  feed.prepend(div);
  if (feed.children.length > 50) {
    feed.lastChild.remove();
  }
}

export async function updateLiveStats() {
  const stats = await window.api.stats.get();
  document.getElementById('stat-viewers').innerText = stats.viewers || 0;
  document.getElementById('stat-likes').innerText = stats.totalLikes || 0;
  document.getElementById('stat-gifts').innerText = stats.totalGifts || 0;
  document.getElementById('stat-wins').innerText = stats.wins || 0;
}

// ══════════════════════════════════════════════════
//   StreamLayers Studio — layers.js
//   Genera las tarjetas con previsualización de overlay
// ══════════════════════════════════════════════════

// Estado de estilo seleccionado por capa
const layerStyles = {
  topLikes:  'list',   // 'list'
  topCoins:  'list',   // 'list' | 'cards'
};

// Estado de fondo transparente por capa id
const layerTransparent = {};

export async function loadLayers() {
  const urls = await window.api.overlay.getUrls();
  const grid = document.getElementById('layers-grid');

  // ── Overlays estáticos ──────────────────────────────────────────────
  const staticLayers = [
    {
      id: 'topLikes',
      title: 'Top Likes',
      url: urls.topLikes,
      desc: 'Ranking de los usuarios con más likes',
      icon: '❤️',
      badge: 'RANKING',
      type: 'topLikes',
    },
    {
      id: 'topCoins',
      title: 'Top Donadores',
      url: urls.topCoins,
      desc: 'Ranking de los mayores donadores',
      icon: '💰',
      badge: 'RANKING',
      type: 'topCoins',
    },
    {
      id: 'winFraction',
      title: 'Wins (Fracción)',
      url: urls.winFraction,
      desc: 'Meta de victorias — ej: 3/5',
      icon: '🏆',
      badge: 'OVERLAY',
      type: 'generic',
      genericIcon: '🏆',
      genericValue: '3 / 5',
      genericLabel: 'Victorias alcanzadas',
    },
    {
      id: 'top12Grid',
      title: 'Top 12 Grid',
      url: urls.top12Grid,
      desc: 'Cuadrícula con los top 12 jugadores',
      icon: '🖼️',
      badge: 'GRID',
      type: 'generic',
      genericIcon: '🖼️',
      genericValue: 'Grid 12',
      genericLabel: 'Visualización en cuadrícula',
    },
    {
      id: 'survival',
      title: 'Survival Stats',
      url: urls.survival,
      desc: 'Temporizador, Kills y Deaths en vivo',
      icon: '⚔️',
      badge: 'STATS',
      type: 'generic',
      genericIcon: '⚔️',
      genericValue: '14:32',
      genericLabel: 'Timer · Kills · Deaths',
    },
    {
      id: 'legend',
      title: 'Gift Legend',
      url: urls.legend,
      desc: 'Guía visual de regalos y sus acciones',
      icon: '📜',
      badge: 'GUÍA',
      type: 'generic',
      genericIcon: '📜',
      genericValue: '',
      genericLabel: 'Tabla de regalos y acciones',
    },
    {
      id: 'goalLikes',
      title: 'Meta de Likes',
      url: urls.goal + '?type=likes&goal=10000',
      desc: 'Barra de progreso de likes del live',
      icon: '❤️',
      badge: 'META',
      type: 'generic',
      genericIcon: '❤️',
      genericValue: '5k / 10k',
      genericLabel: 'Progreso',
    },
    {
      id: 'goalFollowers',
      title: 'Meta de Seguidores',
      url: urls.goal + '?type=followers&goal=50',
      desc: 'Nuevos seguidores durante el live',
      icon: '👤',
      badge: 'META',
      type: 'generic',
      genericIcon: '👤',
      genericValue: '12 / 50',
      genericLabel: 'Progreso',
    },
    {
      id: 'goalCoins',
      title: 'Meta de Monedas',
      url: urls.goal + '?type=coins&goal=1000',
      desc: 'Monedas recolectadas en el live',
      icon: '🪙',
      badge: 'META',
      type: 'generic',
      genericIcon: '🪙',
      genericValue: '350 / 1k',
      genericLabel: 'Progreso',
    },
    {
      id: 'goalSubs',
      title: 'Meta de Superfans',
      url: urls.goal + '?type=subs&goal=5',
      desc: 'Nuevos suscriptores en el live',
      icon: '⭐',
      badge: 'META',
      type: 'generic',
      genericIcon: '⭐',
      genericValue: '1 / 5',
      genericLabel: 'Progreso',
    },
  ];

  grid.innerHTML = '';

  // ── Separador: Overlays de Ranking ──
  grid.appendChild(makeDivider('✨ Overlays de Ranking'));
  staticLayers.slice(0, 2).forEach(l => grid.appendChild(buildCard(l)));

  // ── Separador: Metas del Live ──
  grid.appendChild(makeDivider('🎯 Metas del Live (Progreso)'));
  staticLayers.slice(6, 10).forEach(l => grid.appendChild(buildCard(l)));

  // ── Separador: Overlays de Stats / Juego ──
  grid.appendChild(makeDivider('🎮 Overlays de Estadísticas'));
  staticLayers.slice(2, 6).forEach(l => grid.appendChild(buildCard(l)));
}

// ── Separador visual ──────────────────────────────────────────────────
function makeDivider(label) {
  const div = document.createElement('div');
  div.className = 'layers-section-divider';
  div.textContent = label;
  return div;
}

// ── Construcción de tarjeta ───────────────────────────────────────────
function buildCard(l) {
  const card = document.createElement('div');
  card.className = 'layer-card';
  card.dataset.layerId = l.id;

  // ── Header ──
  const header = document.createElement('div');
  header.className = 'layer-card-header';
  header.innerHTML = `
    <div class="layer-card-icon-wrap">${l.icon}</div>
    <div class="layer-card-meta">
      <div class="layer-card-title">${l.title}</div>
      <div class="layer-card-desc">${l.desc}</div>
    </div>
    <div class="layer-card-badge">${l.badge}</div>
  `;
  card.appendChild(header);

  // ── Style selector (solo para topLikes y topCoins) ──
  if (l.type === 'topLikes' || l.type === 'topCoins') {
    const styles = l.type === 'topLikes'
      ? [{ key: 'list', label: '☰ Lista', dot: '#ff3b5c' }]
      : [
          { key: 'list',  label: '☰ Lista',   dot: '#ffaa00' },
          { key: 'cards', label: '⊞ Tarjetas', dot: '#8b5cf6' },
        ];

    const sel = document.createElement('div');
    sel.className = 'layer-style-selector';
    styles.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'layer-style-btn' + (layerStyles[l.type] === s.key ? ' active' : '');
      btn.innerHTML = `<span class="layer-style-dot" style="background:${s.dot}"></span>${s.label}`;
      btn.onclick = () => {
        layerStyles[l.type] = s.key;
        sel.querySelectorAll('.layer-style-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        refreshPreview(card, l);
        // Update URL input with the correct style param
        const urlInput = card.querySelector('.layer-url');
        if (urlInput) {
          urlInput.value = getStyledUrl(l, s.key, layerTransparent[l.id] || false);
        }
      };
      sel.appendChild(btn);
    });
    card.appendChild(sel);
  }

  // ── Preview Area ──
  const previewArea = document.createElement('div');
  previewArea.className = 'layer-preview-area';
  previewArea.innerHTML = `<span class="layer-preview-label">PREVIEW</span>`;
  card.appendChild(previewArea);

  // ── Render initial preview ──
  renderPreview(previewArea, l);

  // ── URL Row ──
  const urlRow = document.createElement('div');
  urlRow.className = 'layer-url-row';
  const initUrl = getStyledUrl(l, layerStyles[l.type] || 'list');
  urlRow.innerHTML = `
    <input type="text" value="${initUrl}" readonly class="layer-url" onclick="this.select()" />
    <button class="layer-copy-btn" title="Copiar URL">📋 Copiar</button>
  `;

  const copyBtn = urlRow.querySelector('.layer-copy-btn');
  copyBtn.addEventListener('click', () => {
    const urlInput = urlRow.querySelector('.layer-url');
    navigator.clipboard.writeText(urlInput.value).then(() => {
      copyBtn.classList.add('copied');
      copyBtn.textContent = '✅ Copiado';
      setTimeout(() => {
        copyBtn.classList.remove('copied');
        copyBtn.innerHTML = '📋 Copiar';
      }, 2000);
    });
  });

  card.appendChild(urlRow);

  // ── Transparent BG Toggle ──
  const bgRow = document.createElement('div');
  bgRow.className = 'layer-bg-row';
  bgRow.innerHTML = `
    <label class="layer-bg-toggle" title="Elimina el fondo oscuro del overlay">
      <input type="checkbox" class="layer-bg-check" ${layerTransparent[l.id] ? 'checked' : ''} />
      <span class="layer-bg-knob"></span>
      <span class="layer-bg-label">Fondo transparente</span>
    </label>
    <span class="layer-bg-hint">(para chroma key)</span>
  `;
  const bgCheck = bgRow.querySelector('.layer-bg-check');
  bgCheck.addEventListener('change', () => {
    layerTransparent[l.id] = bgCheck.checked;
    const urlInput = card.querySelector('.layer-url');
    if (urlInput) {
      urlInput.value = getStyledUrl(l, layerStyles[l.type] || 'list', bgCheck.checked);
    }
  });

  card.appendChild(bgRow);
  return card;
}

// ── Get URL with style + bg params ───────────────────────────────────
function getStyledUrl(l, style, transparent) {
  let url = l.url;
  const params = [];
  if (l.type === 'topCoins' && style === 'cards') params.push('style=cards');
  if (transparent) params.push('bg=transparent');
  if (params.length) url += (url.includes('?') ? '&' : '?') + params.join('&');
  return url;
}

// ── Refresh preview when style changes ────────────────────────────────
function refreshPreview(card, l) {
  const area = card.querySelector('.layer-preview-area');
  // Limpiar todo excepto el label
  const label = area.querySelector('.layer-preview-label');
  area.innerHTML = '';
  if (label) area.appendChild(label);
  renderPreview(area, l);
}

// ── Render preview content ─────────────────────────────────────────────
function renderPreview(area, l) {
  if (l.type === 'topLikes') {
    area.appendChild(buildListPreview('likes'));
  } else if (l.type === 'topCoins') {
    const style = layerStyles.topCoins || 'list';
    if (style === 'cards') {
      area.appendChild(buildCardsPreview());
    } else {
      area.appendChild(buildListPreview('coins'));
    }
  } else {
    // Generic overlay preview
    const g = document.createElement('div');
    g.className = 'prev-generic';
    g.innerHTML = `
      <div class="prev-generic-icon">${l.genericIcon || l.icon}</div>
      ${l.genericValue ? `<div class="prev-generic-value">${l.genericValue}</div>` : ''}
      <div class="prev-generic-label">${l.genericLabel || l.desc}</div>
    `;
    area.appendChild(g);
  }
}

// ── Preview: Lista (likes o coins) ──────────────────────────────────────
const MOCK_USERS = [
  { name: 'StreamKing99', av: 'p1', r: 'r1', likes: '4.2k likes', coins: '580 coins' },
  { name: 'NightWolf_X',  av: 'p2', r: 'r2', likes: '3.8k likes', coins: '340 coins' },
  { name: 'SkyDancer',    av: 'p3', r: 'r3', likes: '2.1k likes', coins: '210 coins' },
  { name: 'LaserBlade',   av: '',   r: 'rn', likes: '1.5k likes', coins: '100 coins' },
];

function buildListPreview(type) {
  const container = document.createElement('div');
  container.style.cssText = 'position:relative; display:flex; flex-direction:column;';

  // Header strip
  const hdr = document.createElement('div');
  hdr.style.cssText = `
    padding: 6px 10px; font-size: 10px; font-weight: 800; letter-spacing: 0.5px;
    text-transform: uppercase; text-align: center;
    background: ${type === 'likes' ? 'rgba(255,59,92,0.2)' : 'rgba(255,170,0,0.2)'};
    color: ${type === 'likes' ? '#ff3b5c' : '#ffaa00'};
    border-bottom: 1px solid ${type === 'likes' ? 'rgba(255,59,92,0.3)' : 'rgba(255,170,0,0.3)'};
  `;
  hdr.textContent = type === 'likes' ? '❤️ TOP 10 LIKES' : '💰 TOP 10 DONADORES';
  container.appendChild(hdr);

  const wrap = document.createElement('div');
  wrap.className = 'prev-top-list';

  MOCK_USERS.forEach(u => {
    const entry = document.createElement('div');
    entry.className = 'prev-entry';
    entry.innerHTML = `
      <span class="prev-rank ${u.r}">${u.r === 'r1' ? '1' : u.r === 'r2' ? '2' : u.r === 'r3' ? '3' : '4'}</span>
      <div class="prev-avatar ${u.av}">${u.name[0]}</div>
      <span class="prev-name">${u.name}</span>
      <span class="${type === 'likes' ? 'prev-value-likes' : 'prev-value-coins'}">${type === 'likes' ? u.likes : u.coins}</span>
    `;
    wrap.appendChild(entry);
  });

  container.appendChild(wrap);
  return container;
}


// ── Preview: Cards (donadores) ───────────────────────────────────────────
function buildCardsPreview() {
  const container = document.createElement('div');
  container.style.cssText = 'position:relative; display:flex; flex-direction:column;';

  // Header strip
  const hdr = document.createElement('div');
  hdr.style.cssText = `
    padding: 6px 10px; font-size: 10px; font-weight: 800; letter-spacing: 0.5px;
    text-transform: uppercase; text-align: center;
    background: rgba(255,170,0,0.2); color: #ffaa00;
    border-bottom: 1px solid rgba(255,170,0,0.3);
  `;
  hdr.textContent = '💰 TOP DONADORES';
  container.appendChild(hdr);

  const wrap = document.createElement('div');
  wrap.className = 'prev-top-cards';

  const CARDS = [
    { av: 'a1', name: 'StreamKing', coins: '580 🪙', crown: '👑', topClass: 'top-card-1' },
    { av: 'a2', name: 'NightWolf',  coins: '340 🪙', crown: '',   topClass: '' },
    { av: 'a3', name: 'SkyDancer',  coins: '210 🪙', crown: '',   topClass: '' },
    { av: '',   name: 'LaserBlade', coins: '100 🪙', crown: '',   topClass: '' },
    { av: '',   name: 'CoolGamer',  coins: '75 🪙',  crown: '',   topClass: '' },
  ];

  CARDS.forEach(c => {
    const item = document.createElement('div');
    item.className = `prev-card-item ${c.topClass}`;
    item.innerHTML = `
      ${c.crown ? `<div class="prev-card-crown">${c.crown}</div>` : ''}
      <div class="prev-card-avatar ${c.av}">${c.name[0]}</div>
      <div class="prev-card-name">${c.name}</div>
      <div class="prev-card-coins">${c.coins}</div>
    `;
    wrap.appendChild(item);
  });

  container.appendChild(wrap);
  return container;
}

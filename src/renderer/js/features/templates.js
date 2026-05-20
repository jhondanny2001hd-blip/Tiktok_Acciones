import { state } from '../state.js';

const BEDROCK_FILL_IMG = 'data:image/png;base64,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';


let globalCachedGifts = [];
window.currentEditingEventListIdx = null;

export async function loadTemplates() {
  state.templates = await window.api.templates.list();
  state.activeTemplateId = await window.api.templates.getActive();
  renderTemplatesList();
}

export function renderTemplatesList() {
  const list = document.getElementById('templates-list');
  const empty = document.getElementById('templates-empty');
  const count = document.getElementById('template-count');
  
  count.innerText = `${state.templates.length} plantillas`;
  
  Array.from(list.children).forEach(child => {
    if (child.id !== 'templates-empty') child.remove();
  });

  if (state.templates.length === 0) {
    empty.style.display = 'flex';
  } else {
    empty.style.display = 'none';
    state.templates.forEach(t => {
      const card = document.createElement('div');
      card.className = 'template-card';
      const coverUrl = t.coverImage || (t.game === 'Minecraft' ? 'https://minecraftitemids.com/item/64/grass_block.png' : '');
      const coverHtml = coverUrl ? `<img src="${coverUrl}" style="width:48px; height:48px; border-radius:8px; object-fit:cover; margin-right:4px;">` : `<div class="template-icon">🎮</div>`;
      
      card.innerHTML = `
        ${coverHtml}
        <div style="flex: 1;">
          <h3>${t.name} <span class="badge ${t.id === state.activeTemplateId ? 'bg-primary' : 'bg-secondary'}">${t.id === state.activeTemplateId ? 'Activa' : 'Inactiva'}</span></h3>
          <p>Juego: <strong style="color:var(--text);">${t.game || 'Minecraft'}</strong> | Modo: ${t.mode} | ${t.events ? t.events.length : 0} eventos</p>
        </div>
        <div class="template-actions">
          <button class="btn btn-sm btn-ghost btn-activate" data-id="${t.id}">${t.id === state.activeTemplateId ? 'Desactivar' : 'Activar'}</button>
          <button class="btn btn-sm btn-primary btn-edit" data-id="${t.id}">Editar</button>
          <button class="btn btn-sm btn-danger btn-delete" data-id="${t.id}">X</button>
        </div>
      `;
      list.appendChild(card);
    });

    document.querySelectorAll('.btn-activate').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.dataset.id;
        if (id === state.activeTemplateId) {
          await window.api.templates.setActive(null);
        } else {
          await window.api.templates.setActive(id);
        }
        await loadTemplates();
      });
    });

    document.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        openEditor(e.target.dataset.id);
      });
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        if(confirm('¿Eliminar esta plantilla?')) {
          const id = e.target.dataset.id;
          state.templates = state.templates.filter(t => t.id !== id);
          if (id === state.activeTemplateId) await window.api.templates.setActive(null);
          await window.api.templates.save(state.templates);
          await loadTemplates();
        }
      });
    });
  }
}

export async function openEditor(id) {
  state.currentEditorTemplateId = id;
  const template = state.templates.find(t => t.id === id);
  if (!template) return;

  document.getElementById('page-templates').classList.remove('active');
  document.getElementById('page-editor').classList.add('active');
  document.getElementById('editor-title').innerHTML = `Editando: ${template.name} <button class="btn btn-xs btn-ghost" id="btn-edit-template-info" title="Editar Nombre/Icono">✏️</button>`;
  document.getElementById('editor-subtitle').innerText = `${template.events ? template.events.length : 0} eventos configurados`;
  
  const coverUrl = template.coverImage || (template.game === 'Minecraft' ? 'https://minecraftitemids.com/item/64/grass_block.png' : '');
  const iconContainer = document.getElementById('editor-template-icon-container');
  if (iconContainer) {
    iconContainer.innerHTML = coverUrl ? `<img src="${coverUrl}" style="width:48px; height:48px; border-radius:8px; object-fit:cover;">` : `<div class="template-icon" style="font-size:32px;">🎮</div>`;
  }
  
  // Re-bind el botón de editar
  document.getElementById('btn-edit-template-info').addEventListener('click', () => {
    openTemplateModalForEdit(template);
  });
  
  // Mostrar el editor de inmediato sin esperar los regalos
  renderEventsList(template.events || []);
  updateTemplateLegendPreview(template);

  // Cargar regalos en background solo si no están cacheados
  if (globalCachedGifts.length === 0) {
    window.api.tiktok.getGifts().then(fetchedGifts => {
      const seenNames = new Set();
      globalCachedGifts = fetchedGifts.filter(g => {
        if (!g.name) return false;
        const lowerName = g.name.toLowerCase();
        if (seenNames.has(lowerName)) return false;
        seenNames.add(lowerName);
        return true;
      });
      globalCachedGifts.sort((a, b) => (a.diamond_count || 0) - (b.diamond_count || 0));
    }).catch(err => console.warn('[Editor] Gifts no disponibles:', err.message));
  }
}

export function updateTemplateLegendPreview(template) {
  const bar = document.getElementById('legend-preview-bar');
  if (!bar) return;

  const rules = template.events || [];
  if (rules.length === 0) {
    bar.innerHTML = '<div class="empty-legend">Agrega eventos para ver la guía aquí...</div>';
    return;
  }

  function formatThreshold(n) {
    n = parseInt(n) || 0;
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace('.0', '') + 'M';
    if (n >= 1000)    return Math.round(n / 1000) + 'k';
    return String(n);
  }

  const relevantRules = rules.filter(r => 
    ['gift', 'like', 'follow'].includes(r.trigger) && 
    !(r.actions || []).some(a => a.type === 'wins')
  );

  bar.innerHTML = relevantRules.map(rule => {
    let triggerIconHtml = '';
    let thresholdLabel  = '';

    // Action image (top)
    const imgId = rule.image || 'command_block';
    const actionImage = rule.imageUrl || `https://minecraftitemids.com/item/64/${imgId}.png`;
    const repeatCount = rule.repeat || 1;

    if (rule.trigger === 'gift') {
      const gift = globalCachedGifts.find(g => g.id === parseInt(rule.giftId) || g.id === rule.giftId);
      const imgUrl = gift?.image?.url_list?.[0] || rule.giftImage || '';
      triggerIconHtml = imgUrl
        ? `<img src="${imgUrl}" class="trigger-icon-mini">`
        : `<div class="special-trigger-mini">🎁</div>`;
      thresholdLabel = (rule.giftName && rule.giftId) ? rule.giftName : 'Cualquier 🎁';

    } else if (rule.trigger === 'like') {
      triggerIconHtml = `<div class="special-trigger-mini" style="background:radial-gradient(circle,#ef4444,#b91c1c);">❤️</div>`;
      thresholdLabel  = formatThreshold(rule.minLikes) + ' likes';

    } else if (rule.trigger === 'follow') {
      triggerIconHtml = `<div class="special-trigger-mini" style="background:radial-gradient(circle,#22c55e,#16a34a);">👤</div>`;
      thresholdLabel  = 'Follow';
    }

    return `
      <div class="legend-item-mini">
        <div class="action-icon-mini">
          <span class="quantity-mini">${repeatCount}x</span>
          <img src="${actionImage}" onerror="this.src='https://minecraftitemids.com/item/64/command_block.png'">
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
          ${triggerIconHtml}
          <span style="font-size:9px;font-weight:700;color:var(--text-muted);max-width:56px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;">${thresholdLabel}</span>
        </div>
      </div>
    `;
  }).join('');
}



export function renderEventsList(events) {
  const list = document.getElementById('events-list');
  const empty = document.getElementById('events-empty');
  
  Array.from(list.children).forEach(child => {
    if (child.id !== 'events-empty') child.remove();
  });

  if (events.length === 0) {
    empty.style.display = 'block';
  } else {
    empty.style.display = 'none';
    events.forEach((evt, idx) => {
      const row = document.createElement('div');
      row.className = 'event-row';
      
      // Make row draggable via the handle
      row.draggable = true;
      row.dataset.idx = idx;

      // 1. Drag Handle + Sort Controls
      const sortHtml = `
        <div class="event-drag-handle" title="Arrastrar para reordenar">
          <span class="drag-icon">&#8801;</span>
        </div>
      `;

      // 2. Trigger Info
      let triggerIconHtml = '';
      let triggerTypeHtml = '';
      let triggerNameHtml = '';

      if (evt.trigger === 'gift') {
        triggerTypeHtml = '🎁 Gift';
        if (evt.giftId) {
          const gift = globalCachedGifts.find(g => g.id === parseInt(evt.giftId) || g.id === evt.giftId);
          if (gift) {
            const imgUrl = gift.image && gift.image.url_list ? gift.image.url_list[0] : '';
            triggerIconHtml = imgUrl ? `<img src="${imgUrl}" style="width:36px; height:36px; border-radius:50%;"/>` : '🎁';
            triggerNameHtml = gift.name;
          } else if (evt.giftName) {
            // Fallback: usar los datos guardados en el evento (sin necesitar la API)
            const savedImg = evt.giftImage || '';
            triggerIconHtml = savedImg
              ? `<img src="${savedImg}" style="width:36px; height:36px; border-radius:50%;" onerror="this.style.display='none'"/>`
              : '<div style="width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; font-size:18px;">🎁</div>';
            triggerNameHtml = evt.giftName;
          } else {
            triggerIconHtml = '⚠️';
            triggerNameHtml = `<span style="color:var(--danger)">No Disponible</span>`;
          }
        } else {
          triggerIconHtml = '<div style="width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; font-size:18px;">👤</div>';
          triggerTypeHtml = '<span style="font-size:10px; color:var(--text-muted);">🎵 Gift</span>';
          triggerNameHtml = `Cualquiera`;
        }
      } else if (evt.trigger === 'like') {
        triggerTypeHtml = '❤️ Likes';
        triggerIconHtml = '<div style="width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; font-size:18px;">👤</div>';
        triggerNameHtml = `Cualquiera`;
      } else if (evt.trigger === 'follow') {
        triggerTypeHtml = '<span style="font-size:10px; color:var(--text-muted);">🎵 Follow</span>';
        triggerIconHtml = '<div style="width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; font-size:18px;">👤</div>';
        triggerNameHtml = 'Cualquiera';
      }

      const triggerBlockHtml = `
        <div class="event-trigger-block btn-select-trigger" data-idx="${idx}" style="display:flex; align-items:center; gap:12px; width:180px; padding:10px; cursor:pointer; border-radius:12px; background:rgba(255,255,255,0.03); transition:0.2s;">
          ${triggerIconHtml}
          <div class="event-trigger-info" style="display:flex; flex-direction:column;">
            <span style="font-size:12px; font-weight:600; color:var(--text);">${triggerNameHtml}</span>
            <span style="font-size:11px; color:var(--text-muted);">${triggerTypeHtml}</span>
          </div>
        </div>
      `;

      // 3. Action Block
      const winsAction = (evt.actions || []).find(a => a.type === 'wins');
      const isWinsEvent = !!winsAction;
      let actionBlockHtml = '';

      if (isWinsEvent) {
        const op = winsAction.operation === '-' ? '−' : '+';
        const amount = winsAction.amount || 1;
        const opColor = winsAction.operation === '-' ? '#ef4444' : '#4ade80';
        const overlayUrl = `http://localhost:3001/wins-event.html?idx=${idx}&tid=${state.currentEditorTemplateId}`;

        actionBlockHtml = `
          <div class="event-action-block btn-select-image" data-idx="${idx}" style="display:flex; align-items:center; gap:16px; flex:1; padding:10px; cursor:pointer; border-radius:12px; background:rgba(255,255,255,0.03); border: 1px solid ${opColor}40; transition:0.2s;">
            <div style="background:rgba(0,0,0,0.3); border-radius:8px; padding:8px; display:flex; align-items:center; justify-content:center; width:64px; height:64px;">
              <span style="font-size:32px; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5));">🏆</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:4px; flex:1;">
              <span style="font-size:14px; font-weight:700; color:var(--text);">Acción de Wins</span>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:18px; font-weight:900; color:${opColor}; letter-spacing:0.5px;">${op}${amount} WINS</span>
                <button onclick="event.stopPropagation(); navigator.clipboard.writeText('${overlayUrl}');" style="background:${opColor}20; color:${opColor}; border:1px solid ${opColor}50; padding:6px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer; transition:0.2s; white-space:nowrap;" onmouseover="this.style.background='${opColor}40'" onmouseout="this.style.background='${opColor}20'">📋 Copiar Overlay</button>
              </div>
            </div>
          </div>
        `;
      } else {
        const rawImgUrl = evt.imageUrl && evt.imageUrl !== 'undefined' ? evt.imageUrl : null;
        const actionImage = rawImgUrl
          || (evt.image ? `https://minecraftitemids.com/item/64/${evt.image}.png` : 'https://minecraftitemids.com/item/64/command_block.png');
        const actionCmd = evt.actions && evt.actions[0] ? (evt.actions[0].command || evt.actions[0].value || '') : '';
        const actionCount = evt.actions ? evt.actions.length : 0;
        
        actionBlockHtml = `
          <div class="event-action-block btn-select-image" data-idx="${idx}" style="display:flex; align-items:center; gap:16px; flex:1; padding:10px; cursor:pointer; border-radius:12px; background:rgba(255,255,255,0.03); transition:0.2s;">
            <div style="background:rgba(0,0,0,0.3); border-radius:8px; padding:8px; display:flex; align-items:center; justify-content:center; width:64px; height:64px;">
              <img src="${actionImage}" onerror="this.src='https://minecraftitemids.com/item/64/stone.png'" style="width:48px; height:48px; object-fit:contain; image-rendering:pixelated;" />
            </div>
            <div style="display:flex; flex-direction:column; gap:4px; flex:1;">
              <span style="font-size:14px; font-weight:700; color:var(--text);">Custom</span>
              <div style="display:flex; gap:16px; font-size:11px; color:var(--text-dim);">
                <div style="display:flex; flex-direction:column; gap:2px;">
                  <span>Repetición: ${evt.repeat || 1}</span>
                  <span>Intervalo: ${evt.interval || 100}</span>
                  <span>Retraso: ${evt.delay || 0}</span>
                </div>
                <div style="display:flex; flex-direction:column; gap:2px; flex:1;">
                  <span>Comandos: ${actionCount}</span>
                  <span style="font-family:'Consolas', monospace; font-weight:600; color:var(--text);">${actionCmd}</span>
                </div>
              </div>
            </div>
          </div>
        `;
      }


      // 4. Audio Block
      const audioName = evt.sound || 'Sin sonido';
      const audioBlockHtml = `
        <div class="event-audio-block btn-select-audio" data-idx="${idx}" style="display:flex; align-items:center; gap:12px; width:180px; padding:10px; cursor:pointer; border-radius:12px; background:rgba(255,255,255,0.03); transition:0.2s;">
          <div style="font-size:20px; color:var(--text-muted);">+</div>
          <div style="display:flex; flex-direction:column; gap:2px; flex:1;">
            <span style="font-size:12px; font-weight:700; color:var(--text); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:140px;">${audioName}</span>
            <span style="font-size:11px; color:var(--text-dim);">Player: short</span>
            <span style="font-size:11px; color:var(--text-dim);">Volume: 100%</span>
          </div>
        </div>
      `;

      // 5. Ops Block
      const opsBlockHtml = `
        <div class="event-ops-block" style="display:flex; align-items:center; gap:8px;">
          <button class="btn-play-event" data-idx="${idx}" style="background:#ff8c00; color:#fff; border:none; width:36px; height:36px; border-radius:6px; cursor:pointer; font-size:16px; display:flex; align-items:center; justify-content:center; transition:0.2s;" title="Probar Evento">▶</button>
          <button style="background:#1e88e5; color:#fff; border:none; width:36px; height:36px; border-radius:6px; cursor:pointer; font-size:16px; display:flex; align-items:center; justify-content:center; transition:0.2s;" title="Reproducir Sonido">▶</button>
          <button style="background:rgba(255,255,255,0.1); color:var(--text); border:none; width:36px; height:36px; border-radius:6px; cursor:pointer; font-size:14px; display:flex; align-items:center; justify-content:center; transition:0.2s;" title="Duplicar">📑</button>
          <button class="btn-delete-evt" data-idx="${idx}" style="background:#e53935; color:#fff; border:none; width:36px; height:36px; border-radius:6px; cursor:pointer; font-size:16px; display:flex; align-items:center; justify-content:center; transition:0.2s;" title="Eliminar">🗑</button>
        </div>
      `;

      row.innerHTML = sortHtml + triggerBlockHtml + actionBlockHtml + audioBlockHtml + opsBlockHtml;
      list.appendChild(row);
    });

    // Event Listeners for the generated buttons
    document.querySelectorAll('.btn-delete-evt').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const idx = e.currentTarget.dataset.idx;
        const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
        template.events.splice(idx, 1);
        await window.api.templates.save(state.templates);
        openEditor(state.currentEditorTemplateId);
        updateTemplateLegendPreview(template);
      });
    });

    document.querySelectorAll('.btn-move-up').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const idx = parseInt(e.currentTarget.dataset.idx);
        if (idx > 0) moveEvent(idx, idx - 1);
      });
    });

    document.querySelectorAll('.btn-move-down').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const idx = parseInt(e.currentTarget.dataset.idx);
        const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
        if (idx < template.events.length - 1) moveEvent(idx, idx + 1);
      });
    });

    document.querySelectorAll('.btn-play-event').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.currentTarget.dataset.idx;
        const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
        const evt = template.events[idx];
        if (window.api.minecraft && window.api.minecraft.testEvent) {
          window.api.minecraft.testEvent(evt);
        } else {
          console.log('Testing event:', evt);
        }
      });
    });

    // ── Drag & Drop reordering ──
    let dragSrcIdx = null;
    let dropIndicator = null;

    function getDropIndicator() {
      if (!dropIndicator) {
        dropIndicator = document.createElement('div');
        dropIndicator.className = 'drag-drop-indicator';
      }
      return dropIndicator;
    }

    list.querySelectorAll('.event-row').forEach(row => {
      row.addEventListener('dragstart', (e) => {
        dragSrcIdx = parseInt(row.dataset.idx);
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', dragSrcIdx);
      });

      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        getDropIndicator().remove();
        list.querySelectorAll('.event-row').forEach(r => r.classList.remove('drag-over'));
      });

      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        list.querySelectorAll('.event-row').forEach(r => r.classList.remove('drag-over'));
        row.classList.add('drag-over');

        const indicator = getDropIndicator();
        const rect = row.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        if (e.clientY < midY) {
          row.before(indicator);
        } else {
          row.after(indicator);
        }
      });

      row.addEventListener('drop', async (e) => {
        e.preventDefault();
        const toRow = row;
        const toIdx = parseInt(toRow.dataset.idx);
        if (dragSrcIdx === null || dragSrcIdx === toIdx) return;

        const rect = toRow.getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        const insertAfter = e.clientY >= midY;
        let finalIdx;
        if (dragSrcIdx < toIdx) finalIdx = insertAfter ? toIdx : toIdx - 1;
        else finalIdx = insertAfter ? toIdx + 1 : toIdx;

        await moveEvent(dragSrcIdx, finalIdx < 0 ? 0 : finalIdx);
      });
    });

    // Listeners for Opening Selectors
    document.querySelectorAll('.btn-select-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.currentTarget.dataset.idx;
        if (window.openTriggerSelector) window.openTriggerSelector(idx);
      });
    });

    document.querySelectorAll('.btn-select-image').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.currentTarget.dataset.idx;
        if (window.openActionEditor) window.openActionEditor(idx);
      });
    });

    document.querySelectorAll('.btn-select-audio').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.currentTarget.dataset.idx;
        if (window.openAudioSelector) window.openAudioSelector(idx);
      });
    });
  }
}

async function moveEvent(fromIdx, toIdx) {
  const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
  const element = template.events.splice(fromIdx, 1)[0];
  template.events.splice(toIdx, 0, element);
  await window.api.templates.save(state.templates);
  updateTemplateLegendPreview(template);
  openEditor(state.currentEditorTemplateId);
}

let currentModalEventActions = [];
let currentModalEventImage = 'command_block';
let currentModalEventImageUrl = '';

export function renderModalActions() {
  const list = document.getElementById('evt-actions-list');
  if (!list) return;
  let html = '';
  currentModalEventActions.forEach((act, idx) => {
    const isWins = act.type === 'wins';
    const op     = act.operation || '+';
    const amount = act.amount   || 1;

    html += `
      <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px; background:var(--bg-primary); padding:8px; border-radius:8px; border:1px solid var(--border)">
        <div style="flex:1; display:flex; flex-direction:column; gap:4px;">
          <select class="input input-sm modal-action-type" data-idx="${idx}">
            <option value="command" ${act.type === 'command' ? 'selected' : ''}>Comando (RCON)</option>
            <option value="wins"    ${isWins                 ? 'selected' : ''}>🏆 Modificar Wins</option>
          </select>

          ${isWins ? `
            <div style="display:flex; gap:8px; align-items:center;">
              <select class="input input-sm modal-action-wins-op" data-idx="${idx}" style="width:80px;">
                <option value="+" ${op === '+' ? 'selected' : ''}>+ Sumar</option>
                <option value="-" ${op === '-' ? 'selected' : ''}>− Restar</option>
              </select>
              <input type="number" class="input input-sm modal-action-wins-amt" data-idx="${idx}"
                value="${amount}" min="1" max="999" style="width:80px;" />
              <span style="font-size:12px;color:var(--text-muted);">win(s)</span>
            </div>
          ` : `
            <input type="text" class="input input-sm modal-action-cmd" data-idx="${idx}"
              value="${act.command || ''}" placeholder="/summon tnt ~ ~ ~" />
          `}
        </div>
        <button class="btn btn-sm btn-ghost btn-remove-modal-action" data-idx="${idx}">🗑️</button>
      </div>
    `;
  });
  list.innerHTML = html;

  // Listeners: cambio de tipo de acción
  list.querySelectorAll('.modal-action-type').forEach(sel => {
    sel.addEventListener('change', (e) => {
      const idx = e.target.dataset.idx;
      const newType = e.target.value;
      if (newType === 'wins') {
        currentModalEventActions[idx] = { type: 'wins', operation: '+', amount: 1 };
      } else {
        currentModalEventActions[idx] = { type: 'command', command: '' };
      }
      renderModalActions();
    });
  });

  // Listeners: comando RCON
  list.querySelectorAll('.modal-action-cmd').forEach(inp => {
    inp.addEventListener('input', (e) => {
      const idx = e.target.dataset.idx;
      currentModalEventActions[idx].command = e.target.value;
    });
  });

  // Listeners: wins operation (+/-)
  list.querySelectorAll('.modal-action-wins-op').forEach(sel => {
    sel.addEventListener('change', (e) => {
      const idx = e.target.dataset.idx;
      currentModalEventActions[idx].operation = e.target.value;
    });
  });

  // Listeners: wins amount
  list.querySelectorAll('.modal-action-wins-amt').forEach(inp => {
    inp.addEventListener('input', (e) => {
      const idx = e.target.dataset.idx;
      currentModalEventActions[idx].amount = parseInt(e.target.value) || 1;
    });
  });

  // Listeners: eliminar acción
  list.querySelectorAll('.btn-remove-modal-action').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = e.currentTarget.dataset.idx;
      currentModalEventActions.splice(idx, 1);
      renderModalActions();
    });
  });
}

export function initTemplateModals() {
  const modalNew = document.getElementById('modal-new-template');
  let isEditingTemplate = false;
  
  window.openTemplateModalForEdit = (template) => {
    isEditingTemplate = true;
    document.getElementById('modal-template-title').innerText = "Editar Plantilla";
    document.getElementById('modal-template-create').innerText = "Guardar Cambios";
    
    document.getElementById('template-name-input').value = template.name || '';
    if (document.getElementById('template-game-input')) document.getElementById('template-game-input').value = template.game || 'Minecraft';
    document.getElementById('template-cover-input').value = template.coverImage || '';
    
    const preview = document.getElementById('template-cover-preview');
    if (preview) {
      preview.src = template.coverImage || 'https://minecraftitemids.com/item/64/grass_block.png';
    }
    
    document.querySelectorAll('.mode-card').forEach(c => {
      if(c.dataset.mode === template.mode) c.classList.add('selected');
      else c.classList.remove('selected');
    });
    
    const platRadio = document.querySelector(`input[name="platform"][value="${template.platform}"]`);
    if(platRadio) platRadio.checked = true;
    
    modalNew.classList.remove('hidden');
  };

  // New Template Modal
  document.getElementById('btn-new-template')?.addEventListener('click', () => {
    isEditingTemplate = false;
    document.getElementById('modal-template-title').innerText = "Nueva Plantilla";
    document.getElementById('modal-template-create').innerText = "Crear Plantilla";
    document.getElementById('template-name-input').value = '';
    document.getElementById('template-cover-input').value = '';
    const preview = document.getElementById('template-cover-preview');
    if (preview) preview.src = 'https://minecraftitemids.com/item/64/grass_block.png';
    
    modalNew.classList.remove('hidden');
  });
  document.getElementById('modal-template-close')?.addEventListener('click', () => modalNew.classList.add('hidden'));
  document.getElementById('modal-template-cancel')?.addEventListener('click', () => modalNew.classList.add('hidden'));
  
  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', (e) => {
      document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
      e.currentTarget.classList.add('selected');
    });
  });

  document.getElementById('modal-template-create')?.addEventListener('click', async () => {
    const nameInput = document.getElementById('template-name-input');
    const gameInput = document.getElementById('template-game-input');
    const coverInput = document.getElementById('template-cover-input');
    const selectedMode = document.querySelector('.mode-card.selected');
    const platformInput = document.querySelector('input[name="platform"]:checked');
    
    const name = nameInput.value || 'Nueva Plantilla';
    const game = gameInput ? gameInput.value : 'Minecraft';
    const coverImage = coverInput ? coverInput.value : '';
    const mode = selectedMode ? selectedMode.dataset.mode : 'interactive';
    const platform = platformInput ? platformInput.value : 'tiktok';
    
    const newTemplate = {
      id: isEditingTemplate ? state.currentEditorTemplateId : 'tpl_' + Date.now(),
      name,
      game,
      coverImage,
      mode,
      platform,
      events: isEditingTemplate ? (state.templates.find(t => t.id === state.currentEditorTemplateId)?.events || []) : []
    };
    
    if (isEditingTemplate) {
      const idx = state.templates.findIndex(t => t.id === state.currentEditorTemplateId);
      if (idx !== -1) state.templates[idx] = newTemplate;
    } else {
      state.templates.push(newTemplate);
    }
    
    await window.api.templates.save(state.templates);
    modalNew.classList.add('hidden');
    await loadTemplates();
    
    if (isEditingTemplate) {
      openEditor(state.currentEditorTemplateId);
    }
  });

  // Icon Selector Logic
  const iconModal = document.getElementById('modal-template-icon-selector');
  document.getElementById('btn-select-cover-icon')?.addEventListener('click', () => {
    iconModal.classList.remove('hidden');
    loadTemplateIcons();
  });
  document.getElementById('icon-selector-close')?.addEventListener('click', () => iconModal.classList.add('hidden'));
  document.getElementById('icon-selector-cancel')?.addEventListener('click', () => iconModal.classList.add('hidden'));
  
  document.getElementById('btn-open-icons-folder')?.addEventListener('click', () => {
    window.api.icons.openFolder();
  });
  document.getElementById('btn-refresh-icons')?.addEventListener('click', () => {
    loadTemplateIcons();
  });

  async function loadTemplateIcons() {
    const grid = document.getElementById('icons-grid');
    if (!grid) return;
    grid.innerHTML = '<div class="spinner"></div> Cargando iconos...';
    try {
      const files = await window.api.icons.getFiles();
      let html = `
        <div class="gift-card selected" data-icon="">
           <div class="gift-img-placeholder">Ninguno</div>
        </div>
      `;
      files.forEach(f => {
        // use antigravity-file:// to load local images securely
        const src = `antigravity-file:///template_icons/${f}`;
        html += `
          <div class="gift-card" data-icon="${src}">
             <img src="${src}" class="gift-img" style="border-radius:8px; object-fit:cover; width:48px; height:48px;" />
          </div>
        `;
      });
      grid.innerHTML = html;
      
      grid.querySelectorAll('.gift-card').forEach(card => {
        card.addEventListener('click', (e) => {
          grid.querySelectorAll('.gift-card').forEach(c => c.classList.remove('selected'));
          e.currentTarget.classList.add('selected');
        });
      });
    } catch (e) {
      grid.innerHTML = '<span style="color:var(--danger)">Error al cargar iconos.</span>';
    }
  }

  document.getElementById('icon-selector-save')?.addEventListener('click', () => {
    const selected = document.querySelector('#icons-grid .gift-card.selected');
    if (selected) {
      const iconUrl = selected.dataset.icon;
      document.getElementById('template-cover-input').value = iconUrl;
      const preview = document.getElementById('template-cover-preview');
      if (preview) preview.src = iconUrl || 'https://minecraftitemids.com/item/64/grass_block.png';
    }
    iconModal.classList.add('hidden');
  });

  // Add Event Button (Simplified modular flow)
  document.getElementById('btn-add-event')?.addEventListener('click', async () => {
    const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
    if (!template) return;
    if (!template.events) template.events = [];
    
    template.events.push({
      trigger: 'follow',
      giftId: null,
      minCoins: 1,
      minLikes: 1000,
      keyword: '',
      cooldown: 0,
      sound: '',
      image: 'command_block',
      actions: [{ type: 'command', command: '' }],
      repeat: 1,
      delay: 0,
      interval: 100
    });
    
    await window.api.templates.save(state.templates);
    openEditor(state.currentEditorTemplateId);
    updateTemplateLegendPreview(template);
  });

  // Modular Openers
  window.openTriggerSelector = (idx) => {
    window.currentEditingEventListIdx = parseInt(idx, 10);
    const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
    if (!template || !template.events[window.currentEditingEventListIdx]) return;
    
    const evt = template.events[window.currentEditingEventListIdx];
    
    document.getElementById('evt-trigger-type').value = evt.trigger || 'follow';
    document.getElementById('evt-trigger-type').dispatchEvent(new Event('change'));
    document.getElementById('evt-min-likes').value = evt.minLikes || 1000;
    document.getElementById('evt-keyword').value = evt.keyword || '';
    document.getElementById('evt-cooldown').value = evt.cooldown || 0;
    
    document.getElementById('modal-trigger-selector').classList.remove('hidden');
  };

  window.openActionEditor = (idx) => {
    window.currentEditingEventListIdx = parseInt(idx, 10);
    const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
    if (!template || !template.events[window.currentEditingEventListIdx]) return;
    
    const evt = template.events[window.currentEditingEventListIdx];
    
    currentModalEventActions = JSON.parse(JSON.stringify(evt.actions || []));
    if (currentModalEventActions.length === 0) currentModalEventActions.push({ type: 'command', command: '' });
    currentModalEventImage = evt.image || 'command_block';
    currentModalEventImageUrl = evt.imageUrl || '';
    
    const actionImg = document.getElementById('action-editor-img');
    if (actionImg) {
      if (currentModalEventImageUrl) {
        actionImg.src = currentModalEventImageUrl;
      } else {
        actionImg.src = `https://minecraftitemids.com/item/64/${currentModalEventImage}.png`;
      }
    }
    
    document.getElementById('evt-repeat').value = evt.repeat || 1;
    document.getElementById('evt-delay').value = evt.delay || 0;
    document.getElementById('evt-interval').value = evt.interval || 100;
    
    renderModalActions();
    document.getElementById('modal-action-editor').classList.remove('hidden');
  };

  // Modal Closers
  document.getElementById('trigger-selector-close')?.addEventListener('click', () => {
    document.getElementById('modal-trigger-selector').classList.add('hidden');
  });
  document.getElementById('action-editor-close')?.addEventListener('click', () => {
    document.getElementById('modal-action-editor').classList.add('hidden');
  });

  // Trigger Type Change logic
  const triggerTypeSelect = document.getElementById('evt-trigger-type');
  triggerTypeSelect?.addEventListener('change', async (e) => {
    const val = e.target.value;
    document.getElementById('evt-gift-selector').style.display = val === 'gift' ? 'block' : 'none';
    document.getElementById('evt-likes-group').style.display = val === 'like' ? 'block' : 'none';
    document.getElementById('evt-keyword-group').style.display = val === 'comment' ? 'block' : 'none';
    
    if (val === 'gift') {
      if (globalCachedGifts.length === 0) {
        await fetchAndRenderGifts();
      } else {
        renderGiftGrid();
      }
    }
  });

  async function fetchAndRenderGifts() {
    const grid = document.getElementById('gifts-grid');
    if (!grid) return;
    grid.innerHTML = '<div class="gifts-loading">Cargando catálogo de regalos desde TikTok...<div class="spinner"></div></div>';
    
    try {
      let fetchedGifts = await window.api.tiktok.getGifts();
      globalCachedGifts = fetchedGifts.filter(g => g.name);
      globalCachedGifts.sort((a, b) => (a.diamond_count || 0) - (b.diamond_count || 0));
      renderGiftGrid();
    } catch(err) {
      grid.innerHTML = '<div class="gifts-loading" style="color:var(--danger)">Error cargando regalos</div>';
    }
  }

  function renderGiftGrid() {
    const grid = document.getElementById('gifts-grid');
    if (!grid) return;
    const search = document.getElementById('evt-gift-search').value.toLowerCase();
    const hideUsed = document.getElementById('evt-gift-hide-used').checked;
    
    const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
    const usedGiftIds = template && template.events ? template.events.filter(e => e.trigger === 'gift' && e.giftId).map(e => e.giftId) : [];

    let html = `
      <div class="gift-card selected" data-gift-id="any" data-coins="1">
        <div class="gift-img-placeholder">🎁</div>
        <div class="gift-name">Cualquier Regalo</div>
        <div class="gift-coins">-- <span class="coin-icon">💎</span></div>
      </div>
    `;

    globalCachedGifts.forEach(gift => {
      const giftName = gift.name || '';
      if (search && !giftName.toLowerCase().includes(search)) return;
      if (hideUsed && usedGiftIds.includes(gift.id)) return;
      
      const imgUrl = gift.image && gift.image.url_list ? gift.image.url_list[0] : '';
      if (imgUrl && imgUrl.includes('30fe4cd1b7365dbf073b498c18204eed')) return;
      
      html += `
        <div class="gift-card" data-gift-id="${gift.id}" data-coins="${gift.diamond_count || 0}" data-img="${imgUrl}" data-name="${giftName}">
          ${imgUrl ? `<img src="${imgUrl}" class="gift-img" />` : '<div class="gift-img-placeholder">🎁</div>'}
          <div class="gift-name">${giftName}</div>
          <div class="gift-coins">${gift.diamond_count || 0} <span class="coin-icon">💎</span></div>
        </div>
      `;
    });

    grid.innerHTML = html;

    grid.querySelectorAll('.gift-card').forEach(card => {
      card.addEventListener('click', (e) => {
        grid.querySelectorAll('.gift-card').forEach(c => c.classList.remove('selected'));
        e.currentTarget.classList.add('selected');
      });
    });
  }

  document.getElementById('evt-gift-search')?.addEventListener('input', renderGiftGrid);
  document.getElementById('evt-gift-hide-used')?.addEventListener('change', renderGiftGrid);

  // Action Editor Logic
  document.getElementById('evt-add-action')?.addEventListener('click', () => {
    currentModalEventActions.push({ type: 'command', command: '' });
    renderModalActions();
  });

  // Save Handlers
  document.getElementById('trigger-selector-save')?.addEventListener('click', async () => {
    if (window.currentEditingEventListIdx === null) return;
    const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
    if (!template) return;
    const evt = template.events[window.currentEditingEventListIdx];
    
    evt.trigger = document.getElementById('evt-trigger-type').value;
    evt.minLikes = parseInt(document.getElementById('evt-min-likes').value) || 0;
    evt.keyword = document.getElementById('evt-keyword').value;
    evt.cooldown = parseInt(document.getElementById('evt-cooldown').value) || 0;
    
    if (evt.trigger === 'gift') {
      const selectedGift = document.querySelector('.gift-card.selected');
      if (selectedGift) {
        evt.giftId = selectedGift.dataset.giftId === 'any' ? null : selectedGift.dataset.giftId;
        evt.minCoins = parseInt(selectedGift.dataset.coins) || 1;
        evt.giftImage = selectedGift.dataset.img || '';
        evt.giftName = selectedGift.dataset.name || 'Cualquier Regalo';
      }
    }

    await window.api.templates.save(state.templates);
    document.getElementById('modal-trigger-selector').classList.add('hidden');
    openEditor(state.currentEditorTemplateId);
  });

  document.getElementById('action-editor-save')?.addEventListener('click', async () => {
    if (window.currentEditingEventListIdx === null) return;
    const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
    if (!template) return;
    const evt = template.events[window.currentEditingEventListIdx];
    
    evt.image = currentModalEventImage;
    evt.imageUrl = currentModalEventImageUrl;
    evt.actions = JSON.parse(JSON.stringify(currentModalEventActions));
    evt.repeat = parseInt(document.getElementById('evt-repeat').value) || 1;
    evt.delay = parseInt(document.getElementById('evt-delay').value) || 0;
    evt.interval = parseInt(document.getElementById('evt-interval').value) || 100;

    await window.api.templates.save(state.templates);
    document.getElementById('modal-action-editor').classList.add('hidden');
    openEditor(state.currentEditorTemplateId);
  });

  // Other Modal listeners
  document.getElementById('audio-selector-close')?.addEventListener('click', () => {
    document.getElementById('modal-audio-selector').classList.add('hidden');
  });

  window.openAudioSelector = openAudioSelector;
  window.openImageSelector = openImageSelector;

  const mainImageBtn = document.querySelector('#modal-action-editor .btn-select-modal-image');
  if (mainImageBtn) {
    mainImageBtn.addEventListener('click', () => {
      openImageSelector('modal');
    });
  }

  // Botón Copiar URL Overlay de esta plantilla
  document.getElementById('btn-copy-template-overlay')?.addEventListener('click', async () => {
    const urls = await window.api.overlay.getUrls();
    const tplUrl = `${urls.legend}?id=${state.currentEditorTemplateId}`;
    navigator.clipboard.writeText(tplUrl);
    
    const btn = document.getElementById('btn-copy-template-overlay');
    const originalText = btn.innerText;
    btn.innerText = '✅ ¡Copiado!';
    setTimeout(() => btn.innerText = originalText, 2000);
  });
}

let currentEditingEventIdx = null;
let currentPreviewAudio = null;

async function openImageSelector(idx) {
  currentEditingEventIdx = idx;
  const modal = document.getElementById('modal-image-selector');
  modal.classList.remove('hidden');
  await refreshActionImagesGrid();
}

async function refreshActionImagesGrid() {
  const grid = document.getElementById('images-grid');
  if (!grid) return;

  const ITEM = 'https://minecraftitemids.com/item/64/';


  const categories = [
    {
      name: '💣 Explosivos',
      items: [
        { id: 'tnt',               label: 'TNT',            url: `${ITEM}tnt.png` },
        { id: 'tnt_multi',         label: 'TNT x50',        url: `${ITEM}tnt.png` },
        { id: 'fire_charge',       label: 'Fireball',       url: `${ITEM}fire_charge.png` },
        { id: 'creeper_head',      label: 'Creeper',        url: `${ITEM}creeper_head.png` },
        { id: 'wither_skull',      label: 'Wither',         url: `${ITEM}wither_skeleton_skull.png` },
        { id: 'flint_and_steel',   label: 'Eslabón',        url: `${ITEM}flint_and_steel.png` },
      ]
    },
    {
      name: '🟦 Bloques Especiales',
      items: [
        { id: 'bedrock_fill',      label: 'Bedrock Fill',   url: `${ITEM}bedrock.png` },
        { id: 'bedrock',           label: 'Bedrock',        url: `${ITEM}bedrock.png` },
        { id: 'obsidian',          label: 'Obsidiana',      url: `${ITEM}obsidian.png` },
        { id: 'diamond_block',     label: 'Diamante',       url: `${ITEM}diamond_block.png` },
        { id: 'gold_block',        label: 'Oro',            url: `${ITEM}gold_block.png` },
        { id: 'iron_block',        label: 'Hierro',         url: `${ITEM}iron_block.png` },
        { id: 'emerald_block',     label: 'Esmeralda',      url: `${ITEM}emerald_block.png` },
        { id: 'redstone_block',    label: 'Redstone',       url: `${ITEM}redstone_block.png` },
        { id: 'lapis_block',       label: 'Lapislázuli',    url: `${ITEM}lapis_block.png` },
        { id: 'coal_block',        label: 'Carbón',         url: `${ITEM}coal_block.png` },
        { id: 'copper_block',      label: 'Cobre',          url: `${ITEM}copper_block.png` },
        { id: 'netherite_block',   label: 'Netherite',      url: `${ITEM}netherite_block.png` },
      ]
    },
    {
      name: '🌍 Bloques Básicos',
      items: [
        { id: 'stone',             label: 'Piedra',         url: `${ITEM}stone.png` },
        { id: 'cobblestone',       label: 'Adoquín',        url: `${ITEM}cobblestone.png` },
        { id: 'dirt',              label: 'Tierra',         url: `${ITEM}dirt.png` },
        { id: 'oak_log',           label: 'Tronco',         url: `${ITEM}oak_log.png` },
        { id: 'sand',              label: 'Arena',          url: `${ITEM}sand.png` },
        { id: 'gravel',            label: 'Grava',          url: `${ITEM}gravel.png` },
        { id: 'glass',             label: 'Cristal',        url: `${ITEM}glass.png` },
        { id: 'oak_planks',        label: 'Madera',         url: `${ITEM}oak_planks.png` },
        { id: 'sponge',            label: 'Esponja',        url: `${ITEM}sponge.png` },
        { id: 'hay_block',         label: 'Heno',           url: `${ITEM}hay_block.png` },
      ]
    },
    {
      name: '🔥 Nether',
      items: [
        { id: 'netherrack',        label: 'Netherrack',     url: `${ITEM}netherrack.png` },
        { id: 'soul_sand',         label: 'Soul Sand',      url: `${ITEM}soul_sand.png` },
        { id: 'glowstone',         label: 'Glowstone',      url: `${ITEM}glowstone.png` },
        { id: 'nether_brick',      label: 'Nether Brick',   url: `${ITEM}nether_bricks.png` },
        { id: 'magma_block',       label: 'Magma',          url: `${ITEM}magma_block.png` },
      ]
    },
    {
      name: '⚔️ Ítems',
      items: [
        { id: 'diamond_sword',     label: 'Espada',         url: `${ITEM}diamond_sword.png` },
        { id: 'netherite_sword',   label: 'N. Sword',       url: `${ITEM}netherite_sword.png` },
        { id: 'bow',               label: 'Arco',           url: `${ITEM}bow.png` },
        { id: 'crossbow',          label: 'Ballesta',       url: `${ITEM}crossbow.png` },
        { id: 'arrow',             label: 'Flecha',         url: `${ITEM}arrow.png` },
        { id: 'enchanted_golden_apple', label: 'E. Apple',  url: `${ITEM}enchanted_golden_apple.png` },
        { id: 'golden_apple',      label: 'G. Apple',       url: `${ITEM}golden_apple.png` },
        { id: 'apple',             label: 'Apple',          url: `${ITEM}apple.png` },
        { id: 'lava_bucket',       label: 'Lava',           url: `${ITEM}lava_bucket.png` },
        { id: 'water_bucket',      label: 'Agua',           url: `${ITEM}water_bucket.png` },
        { id: 'command_block',     label: 'Comando',        url: `${ITEM}command_block.png` },
        { id: 'totem_of_undying',  label: 'Tótem',          url: `${ITEM}totem_of_undying.png` },
      ]
    },
    {
      name: '🧟 Mobs',
      items: [
        { id: 'zombie_head',       label: 'Zombie',         url: `${ITEM}zombie_head.png` },
        { id: 'skeleton_skull',    label: 'Esqueleto',      url: `${ITEM}skeleton_skull.png` },
        { id: 'zombie_spawn_egg',  label: 'Zombie Egg',     url: `${ITEM}zombie_spawn_egg.png` },
        { id: 'creeper_spawn_egg', label: 'Creeper Egg',    url: `${ITEM}creeper_spawn_egg.png` },
        { id: 'skeleton_spawn_egg',label: 'Skeleton Egg',   url: `${ITEM}skeleton_spawn_egg.png` },
        { id: 'sheep_spawn_egg',   label: 'Sheep Egg',      url: `${ITEM}sheep_spawn_egg.png` },
        { id: 'enderman_spawn_egg',label: 'Enderman Egg',   url: `${ITEM}enderman_spawn_egg.png` },
        { id: 'blaze_spawn_egg',   label: 'Blaze Egg',      url: `${ITEM}blaze_spawn_egg.png` },
      ]
    },
  ];

  try {
    const customFiles = await window.api.images.getFiles();
    if (customFiles && customFiles.length > 0) {
      const customCategory = {
        name: '📁 Tus Imágenes/GIFs',
        items: customFiles.map(f => ({
          id: `custom_${f}`,
          label: f,
          url: `http://localhost:3001/images/${f}`
        }))
      };
      categories.unshift(customCategory);
    }
  } catch (err) {
    console.error('Error loading custom images', err);
  }

  let html = '';
  categories.forEach(cat => {
    html += `<div style="grid-column:1/-1; font-size:12px; font-weight:700; color:var(--text-dim); margin:12px 0 6px 0; padding-bottom:6px; border-bottom:1px solid var(--border);">${cat.name}</div>`;
    cat.items.forEach(item => {
      html += `
        <div class="image-select-card" data-block="${item.id}" data-url="${item.url}"
             style="text-align:center; cursor:pointer; padding:10px 6px; background:var(--bg-card); border:1px solid var(--border); border-radius:10px; transition:all 0.15s;">
          <img src="${item.url}" 
               onerror="this.src='${ITEM}stone.png'" 
               style="width:52px;height:52px;object-fit:contain;image-rendering:pixelated;" />
          <div style="font-size:10px; margin-top:6px; color:var(--text-muted); line-height:1.2;">${item.label}</div>
        </div>
      `;
    });
  });

  grid.innerHTML = `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(80px, 1fr)); gap:10px;">${html}</div>`;

  // Hover effect
  grid.querySelectorAll('.image-select-card').forEach(card => {
    card.addEventListener('mouseenter', () => { card.style.borderColor = 'var(--accent)'; card.style.background = 'var(--bg-card-hover)'; });
    card.addEventListener('mouseleave', () => { card.style.borderColor = 'var(--border)'; card.style.background = 'var(--bg-card)'; });

    card.addEventListener('click', async (e) => {
      const block = e.currentTarget.dataset.block;
      const url = e.currentTarget.dataset.url;

      if (currentEditingEventIdx === 'modal') {
        currentModalEventImage = block;
        currentModalEventImageUrl = url;
        const actionImg = document.getElementById('action-editor-img');
        if (actionImg) actionImg.src = url;
      } else if (currentEditingEventIdx === 'new') {
        currentModalEventImage = block;
        renderModalActions();
      } else {
        const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
        if (template && template.events[currentEditingEventIdx]) {
          template.events[currentEditingEventIdx].image = block;
          template.events[currentEditingEventIdx].imageUrl = url;
          await window.api.templates.save(state.templates);
          openEditor(state.currentEditorTemplateId);
        }
      }
      document.getElementById('modal-image-selector').classList.add('hidden');
    });
  });
}

// Inicialización de eventos estáticos del Image Selector
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-open-images-folder')?.addEventListener('click', () => {
    window.api.images.openFolder();
  });
  
  document.getElementById('btn-refresh-action-images')?.addEventListener('click', async () => {
    await refreshActionImagesGrid();
  });

  document.getElementById('image-selector-close')?.addEventListener('click', () => {
    document.getElementById('modal-image-selector').classList.add('hidden');
  });

  // Silent reload al enfocar la ventana
  window.addEventListener('focus', () => {
    const modal = document.getElementById('modal-image-selector');
    if (modal && !modal.classList.contains('hidden')) {
      refreshActionImagesGrid();
    }
  });
});

async function openAudioSelector(idx) {
  currentEditingEventIdx = parseInt(idx, 10);
  const modal = document.getElementById('modal-audio-selector');
  const list = document.getElementById('audios-list');
  
  try {
    const files = await window.api.audio.getFiles();
    if (files.length === 0) {
      list.innerHTML = '<div class="empty-state-small">No hay audios en la carpeta local "/audios/". Añade archivos .mp3 ahí.</div>';
    } else {
      let html = '<div style="display:flex;flex-direction:column;gap:8px;">';
      html += `
        <div class="audio-select-row" style="display:flex;align-items:center;gap:12px;padding:8px;background:var(--bg-card);border:1px solid var(--border);border-radius:8px;">
          <span style="flex:1;font-size:13px;font-weight:600;color:var(--text-muted)">❌ Quitar sonido</span>
          <button class="btn btn-sm btn-primary btn-select-audio-file" data-file="">Seleccionar</button>
        </div>
      `;
      files.forEach(file => {
        html += `
          <div class="audio-select-row" style="display:flex;align-items:center;gap:12px;padding:8px;background:var(--bg-card);border:1px solid var(--border);border-radius:8px;">
            <button class="btn btn-sm btn-ghost btn-play-audio-preview" data-file="${file}" style="font-size:16px;">▶</button>
            <span class="audio-select-name" style="flex:1;font-size:13px;">${file}</span>
            <button class="btn btn-sm btn-primary btn-select-audio-file" data-file="${file}">Seleccionar</button>
          </div>
        `;
      });
      html += '</div>';
      list.innerHTML = html;
      
      list.querySelectorAll('.btn-select-audio-file').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          const file = e.currentTarget.dataset.file;
          
          if (currentEditingEventIdx === 'new') {
            document.getElementById('evt-sound').value = file;
          } else {
            const template = state.templates.find(t => t.id === state.currentEditorTemplateId);
            template.events[currentEditingEventIdx].sound = file || null;
            await window.api.templates.save(state.templates);
            openEditor(state.currentEditorTemplateId);
          }
          
          if (currentPreviewAudio) { currentPreviewAudio.pause(); currentPreviewAudio = null; }
          modal.classList.add('hidden');
        });
      });
    }
  } catch (err) {
    list.innerHTML = '<div class="empty-state-small" style="color:var(--danger)">Error cargando audios</div>';
  }
  
  modal.classList.remove('hidden');
}


function initInteractiveMap() {
  const mapContainer = document.getElementById('nesvizh-map');
  if (!mapContainer) return;

  mapContainer.innerHTML = `
    <div id="map-viewport" style="width:100%;height:100%;overflow:hidden;position:relative;cursor:grab;background:#08090E;">
      <svg id="nesvizh-svg" viewBox="0 0 1000 700" style="width:100%;height:100%;transform-origin:center center;transition:transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
          </pattern>
          <radialGradient id="heat-high" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255, 77, 77, 0.38)" />
            <stop offset="100%" stop-color="rgba(255, 77, 77, 0)" />
          </radialGradient>
          <radialGradient id="heat-med" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255, 214, 0, 0.30)" />
            <stop offset="100%" stop-color="rgba(255, 214, 0, 0)" />
          </radialGradient>
          <radialGradient id="heat-low" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(0, 230, 118, 0.25)" />
            <stop offset="100%" stop-color="rgba(0, 230, 118, 0)" />
          </radialGradient>
        </defs>

        <rect width="1000" height="700" fill="url(#grid)" />
        <path d="M 560,120 Q 760,90 860,220 Q 910,360 760,410 Q 610,390 560,260 Z" fill="rgba(0, 230, 118, 0.04)" stroke="rgba(0, 230, 118, 0.14)" stroke-width="1.5" />
        <path d="M 430,490 Q 640,460 730,570 Q 680,670 480,650 Q 390,590 430,490 Z" fill="rgba(0, 230, 118, 0.04)" stroke="rgba(0, 230, 118, 0.14)" stroke-width="1.5" />
        <path d="M 510,160 Q 570,230 545,355 Q 525,440 460,490 L 495,510 Q 570,445 595,355 Q 625,220 555,145 Z" fill="rgba(0, 180, 255, 0.11)" stroke="rgba(0, 180, 255, 0.26)" stroke-width="1.5" />
        <ellipse cx="685" cy="255" rx="68" ry="52" fill="rgba(0, 180, 255, 0.09)" stroke="rgba(0, 180, 255, 0.32)" stroke-width="2" />
        <path d="M 80,450 L 270,415 L 420,340 L 485,385 L 575,320 L 680,255" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 270,415 L 220,240 L 140,150" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2.5" />
        <path d="M 270,415 L 330,580 L 560,560" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2.5" />

        <text x="145" y="380" fill="rgba(255,255,255,0.22)" font-size="11" font-weight="600" letter-spacing="2">OLD TOWN CENTER</text>
        <text x="740" y="175" fill="rgba(0,230,118,0.35)" font-size="11" font-weight="600" letter-spacing="2">CASTLE PARK</text>
        <text x="585" y="625" fill="rgba(0,230,118,0.35)" font-size="11" font-weight="600" letter-spacing="2">ALBA LANDSCAPE PARK</text>

        <g id="heatmap-layer"></g>
        <polyline id="route-polyline" fill="none" stroke="#FFD600" stroke-width="3.5" stroke-dasharray="8 6" opacity="0.9" />
        <g id="pins-layer"></g>
      </svg>

      <div style="position:absolute;left:20px;top:20px;background:rgba(17,19,27,0.9);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:12px 16px;z-index:20;width:270px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:11px;color:#8B90A0;font-weight:600;">CROWD TIME SIMULATION</span>
          <strong id="sim-time-label" style="font-size:12px;color:#FFD600;">14:00 (Peak)</strong>
        </div>
        <input type="range" id="sim-time-slider" min="10" max="20" value="14" style="width:100%;accent-color:#FFD600;cursor:pointer;" />
        <div id="ai-crowd-tip" style="font-size:11px;color:#00E676;margin-top:6px;line-height:1.4;">
          ✦ AI Tip: Castle load is high (88%). Start at Alba Park (24%).
        </div>
      </div>

      <div style="position:absolute;left:20px;bottom:20px;display:flex;flex-direction:column;gap:6px;z-index:20;">
        <button id="zoom-in-btn" style="width:36px;height:36px;border-radius:8px;background:#181B26;border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:18px;cursor:pointer;">+</button>
        <button id="zoom-out-btn" style="width:36px;height:36px;border-radius:8px;background:#181B26;border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:18px;cursor:pointer;">−</button>
        <button id="zoom-reset-btn" style="width:36px;height:36px;border-radius:8px;background:#181B26;border:1px solid rgba(255,255,255,0.12);color:#FFD600;font-size:12px;font-weight:700;cursor:pointer;">1:1</button>
      </div>
    </div>
  `;

  setupMapControls();
  setupTimeSimulation();
  injectAudioButton();
  renderHeatmap(14);
  renderPins();
  drawRouteLine();
  animateRouteDash();
}

function animateRouteDash() {
  let offset = 0;
  setInterval(() => {
    const poly = document.getElementById('route-polyline');
    if (poly) {
      offset = (offset - 1) % 28;
      poly.setAttribute('stroke-dashoffset', offset);
    }
  }, 60);
}

function setupTimeSimulation() {
  const slider = document.getElementById('sim-time-slider');
  const label = document.getElementById('sim-time-label');
  const tip = document.getElementById('ai-crowd-tip');
  if (!slider) return;

  slider.oninput = () => {
    const hour = parseInt(slider.value, 10);
    const isPeak = hour >= 13 && hour <= 16;
    label.textContent = `${hour}:00 ${isPeak ? '(Peak)' : '(Calm)'}`;
    label.style.color = isPeak ? '#FF5252' : '#00E676';

    if (isPeak) {
      tip.style.color = '#FFD600';
      tip.textContent = `✦ AI Tip: High crowd at Castle (${65 + (hour - 12) * 8}%). Best window for Alba Park.`;
    } else {
      tip.style.color = '#00E676';
      tip.textContent = `✦ AI Tip: Optimal low-crowd window across all heritage landmarks.`;
    }
    renderHeatmap(hour);
  };
}

function renderHeatmap(hour) {
  const layer = document.getElementById('heatmap-layer');
  if (!layer) return;
  const factor = (hour >= 13 && hour <= 16) ? 1.25 : 0.75;

  layer.innerHTML = SPOTS.map(spot => {
    const baseLoad = parseInt(spot.load, 10) || 50;
    const currentLoad = Math.min(98, Math.round(baseLoad * factor));
    const grad = currentLoad > 75 ? 'url(#heat-high)' : currentLoad > 45 ? 'url(#heat-med)' : 'url(#heat-low)';
    const r = currentLoad > 75 ? 95 : 70;
    return `<circle cx="${spot.x}" cy="${spot.y}" r="${r}" fill="${grad}" style="transition:all 0.4s ease;" />`;
  }).join('');
}

function injectAudioButton() {
  const actions = document.querySelector('.drawer-actions');
  if (!actions || document.getElementById('ai-audio-btn')) return;

  const audioBtn = document.createElement('button');
  audioBtn.id = 'ai-audio-btn';
  audioBtn.className = 'btn-secondary';
  audioBtn.style.width = '100%';
  audioBtn.style.marginTop = '8px';
  audioBtn.style.borderColor = 'rgba(255, 214, 0, 0.35)';
  audioBtn.style.color = '#FFD600';
  audioBtn.textContent = '▶ Listen AI Audio Guide';

  let speaking = false;
  audioBtn.onclick = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      audioBtn.textContent = '▶ Listen AI Audio Guide';
      return;
    }
    const utterance = new SpeechSynthesisUtterance(`${APP_STATE.selectedSpot.name}. ${APP_STATE.selectedSpot.desc}`);
    utterance.lang = 'en-US';
    utterance.rate = 1.02;
    utterance.onend = () => {
      speaking = false;
      audioBtn.textContent = '▶ Listen AI Audio Guide';
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    speaking = true;
    audioBtn.textContent = '❚❚ Playing AI Guide...';
  };

  actions.parentNode.appendChild(audioBtn);
}

function updateMapTransform() {
  const svg = document.getElementById('nesvizh-svg');
  if (svg) svg.style.transform = `translate(${APP_STATE.panX}px, ${APP_STATE.panY}px) scale(${APP_STATE.zoom})`;
}

function setupMapControls() {
  const viewport = document.getElementById('map-viewport');
  const svg = document.getElementById('nesvizh-svg');
  let isPanning = false, startX = 0, startY = 0;

  document.getElementById('zoom-in-btn').onclick = () => { APP_STATE.zoom = Math.min(2.4, APP_STATE.zoom + 0.25); updateMapTransform(); };
  document.getElementById('zoom-out-btn').onclick = () => { APP_STATE.zoom = Math.max(0.8, APP_STATE.zoom - 0.25); updateMapTransform(); };
  document.getElementById('zoom-reset-btn').onclick = () => { APP_STATE.zoom = 1; APP_STATE.panX = 0; APP_STATE.panY = 0; updateMapTransform(); };

  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.18 : -0.18;
    APP_STATE.zoom = Math.min(2.4, Math.max(0.8, APP_STATE.zoom + delta));
    updateMapTransform();
  }, { passive: false });

  viewport.addEventListener('mousedown', e => {
    if (e.target.closest('.spot-pin-group') || e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
    isPanning = true;
    startX = e.clientX - APP_STATE.panX;
    startY = e.clientY - APP_STATE.panY;
    viewport.style.cursor = 'grabbing';
    svg.style.transition = 'none';
  });

  window.addEventListener('mousemove', e => {
    if (!isPanning) return;
    APP_STATE.panX = e.clientX - startX;
    APP_STATE.panY = e.clientY - startY;
    updateMapTransform();
  });

  window.addEventListener('mouseup', () => {
    if (!isPanning) return;
    isPanning = false;
    viewport.style.cursor = 'grab';
    svg.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)';
  });
}

function drawRouteLine() {
  const poly = document.getElementById('route-polyline');
  if (poly) poly.setAttribute('points', APP_STATE.customRoute.map(s => `${s.x},${s.y}`).join(' '));
}




function renderPins() {
  const layer = document.getElementById('pins-layer');
  if (!layer) return;
  const filtered = APP_STATE.activeFilter === 'all' ? SPOTS : SPOTS.filter(s => s.category === APP_STATE.activeFilter);
  const isRu = APP_STATE.lang === 'ru';

  layer.innerHTML = filtered.map(spot => {
    const active = spot.id === APP_STATE.selectedSpot.id;
    const label = isRu ? spot.shortName_ru : spot.shortName;
    return `
      <g class="spot-pin-group" data-id="${spot.id}" style="cursor:pointer;">
        <circle cx="${spot.x}" cy="${spot.y}" r="${active ? 22 : 14}" fill="rgba(255, 214, 0, ${active ? '0.32' : '0.14'})" />
        <circle cx="${spot.x}" cy="${spot.y}" r="${active ? 10 : 7}" fill="#FFD600" stroke="#090A0F" stroke-width="2.5" />
        <rect x="${spot.x + 14}" y="${spot.y - 12}" width="${label.length * 7.5 + 16}" height="22" rx="6" fill="rgba(17, 19, 27, 0.92)" stroke="${active ? '#FFD600' : 'rgba(255,255,255,0.16)'}" />
        <text x="${spot.x + 22}" y="${spot.y + 3}" fill="${active ? '#FFD600' : '#F4F5F7'}" font-size="11" font-weight="600">${label}</text>
      </g>
    `;
  }).join('');

  document.querySelectorAll('.spot-pin-group').forEach(el => {
    el.onclick = () => selectSpot(SPOTS.find(s => s.id === parseInt(el.dataset.id, 10)));
  });
}

function selectSpot(spot) {
  if (!spot) return;
  window.speechSynthesis && window.speechSynthesis.cancel();
  const isRu = APP_STATE.lang === 'ru';
  const audioBtn = document.getElementById('ai-audio-btn');
  if (audioBtn) audioBtn.textContent = isRu ? '▶ Слушать AI-аудиогид' : '▶ Listen AI Audio Guide';

  APP_STATE.selectedSpot = spot;
  document.getElementById('drawer-category').textContent = spot.category.toUpperCase();
  document.getElementById('drawer-title').textContent = isRu ? spot.name_ru : spot.name;
  document.getElementById('drawer-desc').textContent = isRu ? spot.desc_ru : spot.desc;
  document.getElementById('drawer-load').textContent = isRu ? spot.load_ru : spot.load;
  document.getElementById('drawer-time').textContent = isRu ? spot.time_ru : spot.time;
  renderPins();
}


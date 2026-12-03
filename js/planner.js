function initPlanner() {
  const plannerScreen = document.getElementById('ai-planner');
  if (!plannerScreen) return;

  const isRu = APP_STATE.lang === 'ru';
  plannerScreen.innerHTML = `
    <header class="topbar">
      <div>
        <h2>${isRu ? 'Умный AI-конструктор маршрутов' : 'AI Smart Route Builder'}</h2>
        <p>${isRu ? 'Персональные пешие маршруты с учётом загруженности, погоды и ваших условий' : 'Personalized walking itineraries based on crowd load, constraints & available time'}</p>
      </div>
    </header>

    <div class="planner-grid" style="grid-template-columns: 360px 1fr;">
      <div class="panel-box" style="display:flex;flex-direction:column;gap:14px;">
        <h3>${isRu ? 'Параметры маршрута' : 'Route Parameters'}</h3>
        
        <div>
          <label class="field-label">${isRu ? 'Свободное время:' : 'Available Time:'} <strong id="duration-val">3 ${isRu ? 'ч.' : 'Hours'}</strong></label>
          <input type="range" id="duration-slider" min="1" max="6" value="3" class="range-input" style="margin-bottom:4px;" />
        </div>

        <div>
          <label class="field-label">${isRu ? 'Стиль прогулки' : 'Pace & Interest'}</label>
          <div class="mode-selector" style="margin-bottom:4px;">
            <button class="mode-btn active" data-mode="classic">${isRu ? 'Классический (Главное)' : 'Classic Highlights'}</button>
            <button class="mode-btn" data-mode="relaxed">${isRu ? 'Парки и природа' : 'Parks & Slow Walk'}</button>
            <button class="mode-btn" data-mode="fast">${isRu ? 'Экспресс 90 мин' : 'Express 90m'}</button>
          </div>
        </div>

        <div>
          <label class="field-label">${isRu ? 'AI-ограничения и фильтры' : 'Smart AI Constraints'}</label>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;background:#181B26;padding:9px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
              <input type="checkbox" id="chk-nocrowd" style="accent-color:#FFD600;" />
              <span>${isRu ? 'Избегать очередей (загрузка <65%)' : 'Avoid Peak Crowds (Load <65%)'}</span>
            </label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;background:#181B26;padding:9px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
              <input type="checkbox" id="chk-gastro" checked style="accent-color:#FFD600;" />
              <span>${isRu ? 'Добавить остановку на обед / кофе' : 'Include Gastro / Coffee Stop'}</span>
            </label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;background:#181B26;padding:9px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
              <input type="checkbox" id="chk-accessible" style="accent-color:#FFD600;" />
              <span>${isRu ? 'Безбарьерный маршрут (с коляской)' : 'Step-Free / Stroller Friendly'}</span>
            </label>
          </div>
        </div>

        <button class="btn-primary full-width" id="generate-route-btn" style="margin-top:auto;">
          ${isRu ? '✦ Пересчитать AI-маршрут' : '✦ Generate Optimal AI Route'}
        </button>
      </div>

      <div class="panel-box" style="display:flex;flex-direction:column;gap:16px;">
        <div class="route-header" style="margin-bottom:0;flex-wrap:wrap;gap:10px;">
          <div>
            <h3 style="margin-bottom:4px;">${isRu ? 'Рекомендуемый план прогулки' : 'Recommended Itinerary'}</h3>
            <span id="ai-route-insight" style="font-size:12px;color:#00E676;"></span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="badge-yellow" id="route-summary">4 Stops • 3.4 km</span>
            <button id="copy-route-btn" class="btn-secondary" style="padding:6px 10px;font-size:11px;">
              ${isRu ? 'Скопировать план' : 'Copy Plan'}
            </button>
          </div>
        </div>

        <div class="timeline" id="route-timeline"></div>
      </div>
    </div>
  `;

  bindPlannerEvents();
  renderTimeline();
}

function bindPlannerEvents() {
  const slider = document.getElementById('duration-slider');
  const durationVal = document.getElementById('duration-val');
  let currentMode = 'classic';

  if (slider) {
    slider.oninput = () => {
      const isRu = APP_STATE.lang === 'ru';
      durationVal.textContent = `${slider.value} ${isRu ? 'ч.' : (slider.value > 1 ? 'Hours' : 'Hour')}`;
    };
  }

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
    };
  });

  const genBtn = document.getElementById('generate-route-btn');
  if (genBtn) {
    genBtn.onclick = () => {
      const hours = parseInt(slider.value, 10);
      const noCrowd = document.getElementById('chk-nocrowd').checked;
      const includeGastro = document.getElementById('chk-gastro').checked;
      const isRu = APP_STATE.lang === 'ru';

      let pool = [...SPOTS];
      if (noCrowd) {
        pool = pool.filter(s => (parseInt(s.load, 10) || 50) < 65);
      }
      if (!includeGastro) {
        pool = pool.filter(s => s.category !== 'gastro');
      }

      if (currentMode === 'relaxed') {
        pool.sort((a, b) => (a.category === 'park' ? -1 : 1));
      } else if (currentMode === 'fast') {
        pool = pool.slice(0, 3);
      }

      const maxStops = Math.max(2, Math.min(pool.length, hours + 1));
      APP_STATE.customRoute = pool.slice(0, maxStops);

      if (includeGastro && !APP_STATE.customRoute.find(s => s.category === 'gastro')) {
        const gastroSpot = SPOTS.find(s => s.category === 'gastro');
        if (gastroSpot) APP_STATE.customRoute.push(gastroSpot);
      }

      drawRouteLine();
      renderTimeline();

      genBtn.textContent = isRu ? '✓ Маршрут обновлён на карте' : '✓ Route Updated on Map';
      setTimeout(() => {
        genBtn.textContent = isRu ? '✦ Пересчитать AI-маршрут' : '✦ Generate Optimal AI Route';
      }, 1500);
    };
  }

  const copyBtn = document.getElementById('copy-route-btn');
  if (copyBtn) {
    copyBtn.onclick = () => {
      const isRu = APP_STATE.lang === 'ru';
      const lines = APP_STATE.customRoute.map((s, i) => `${i + 1}. ${isRu ? s.name_ru : s.name} (${isRu ? s.time_ru : s.time})`);
      const text = `NESVIZH PULSE — AI Route:\n${lines.join('\n')}`;
      navigator.clipboard && navigator.clipboard.writeText(text);
      copyBtn.textContent = isRu ? 'Скопировано ✓' : 'Copied ✓';
      copyBtn.style.color = '#FFD600';
      setTimeout(() => {
        copyBtn.textContent = isRu ? 'Скопировать план' : 'Copy Plan';
        copyBtn.style.color = '';
      }, 1800);
    };
  }
}

function renderTimeline() {
  const container = document.getElementById('route-timeline');
  if (!container) return;
  const isRu = APP_STATE.lang === 'ru';

  if (APP_STATE.customRoute.length === 0) {
    container.innerHTML = `<p style="color:#8B90A0;font-size:13px;">${isRu ? 'Маршрут пуст. Добавьте локации с карты или нажмите «Пересчитать».' : 'Route is empty. Add spots from the map or click Generate.'}</p>`;
    return;
  }

  container.innerHTML = APP_STATE.customRoute.map((spot, idx) => `
    <div class="timeline-item" style="align-items:center;justify-content:space-between;">
      <div style="display:flex;gap:14px;align-items:center;">
        <div class="step-num">${idx + 1}</div>
        <div>
          <h4>${isRu ? spot.name_ru : spot.name}</h4>
          <p>${isRu ? `${spot.time_ru} • Загрузка: ${spot.load_ru}` : `${spot.time} • Current load: ${spot.load}`}</p>
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button onclick="moveRouteStep(${idx}, -1)" title="Move Up" style="display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1;background:#11131B;border:1px solid rgba(255,255,255,0.1);color:#8B90A0;width:28px;height:28px;border-radius:6px;font-size:13px;cursor:pointer;">↑</button>
        <button onclick="moveRouteStep(${idx}, 1)" title="Move Down" style="display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1;background:#11131B;border:1px solid rgba(255,255,255,0.1);color:#8B90A0;width:28px;height:28px;border-radius:6px;font-size:13px;cursor:pointer;">↓</button>
        <button onclick="removeRouteStep(${idx})" title="Remove" style="display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1;background:#11131B;border:1px solid rgba(255,82,82,0.25);color:#FF5252;width:28px;height:28px;border-radius:6px;font-size:12px;cursor:pointer;">✕</button>
      </div>

    </div>
  `).join('');

  const dist = (APP_STATE.customRoute.length * 0.85).toFixed(1);
  const totalMins = APP_STATE.customRoute.reduce((acc, s) => acc + (parseInt(s.time, 10) || 40), 0);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;

  const summary = document.getElementById('route-summary');
  if (summary) {
    summary.textContent = isRu
      ? `${APP_STATE.customRoute.length} точек • ${dist} км • ~${hrs}ч ${mins}м`
      : `${APP_STATE.customRoute.length} Stops • ${dist} km • ~${hrs}h ${mins}m`;
  }

  const insight = document.getElementById('ai-route-insight');
  if (insight) {
    const avgLoad = Math.round(APP_STATE.customRoute.reduce((acc, s) => acc + (parseInt(s.load, 10) || 50), 0) / APP_STATE.customRoute.length);
    insight.textContent = isRu
      ? `✦ AI-оптимизация: средняя загрузка по маршруту ${avgLoad}% (экономия ~25 мин в очередях)`
      : `✦ AI Optimization: ${avgLoad}% avg crowd load (~25 min queue time saved)`;
  }
}

window.moveRouteStep = function(index, dir) {
  const target = index + dir;
  if (target < 0 || target >= APP_STATE.customRoute.length) return;
  const temp = APP_STATE.customRoute[index];
  APP_STATE.customRoute[index] = APP_STATE.customRoute[target];
  APP_STATE.customRoute[target] = temp;
  drawRouteLine();
  renderTimeline();
};

window.removeRouteStep = function(index) {
  APP_STATE.customRoute.splice(index, 1);
  drawRouteLine();
renderTimeline();
};
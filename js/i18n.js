const DICT = {
  en: {
    brandSub: "Smart Tourism & City Telemetry",
    navMap: "◈ Live City Map",
    navPlanner: "✦ AI Route Builder",
    navAnalytics: "▤ Visitor Analytics",
    liveLoc: "Live Telemetry • Nesvizh, BY",
    activeVis: "Active Visitors",
    avgLoad: "Avg. Load",
    protoBy: "Product & AI Prototype by",
    mapTitle: "Interactive Cultural Map",
    mapSub: "Real-time crowd density, audio guides & historical landmarks",
    filterAll: "All Spots (6)",
    filterHeritage: "Heritage",
    filterPark: "Parks & Nature",
    filterGastro: "Gastro & Rest",
    simTitle: "CROWD TIME SIMULATION",
    simTipCalm: "✦ AI Tip: Optimal low-crowd window across all heritage landmarks.",
    simTipPeak: "✦ AI Tip: High crowd at Castle. Best window for Alba Park.",
    crowdLabel: "Crowd Load",
    visitLabel: "Est. Visit",
    addRoute: "+ Add to AI Route",
    centerMap: "Center Map",
    audioBtn: "▶ Listen AI Audio Guide",
    plannerTitle: "AI Smart Route Builder",
    plannerSub: "Personalized walking itineraries based on crowd load & available time",
    cfgTitle: "Configure Your Visit",
    availTime: "Available Time:",
    paceLabel: "Pace & Interest",
    modeClassic: "Classic Highlights",
    modeRelaxed: "Parks & Slow Walk",
    modeFast: "Express 90m",
    genBtn: "✦ Generate Optimal AI Route",
    recTitle: "Recommended Itinerary",
    analyticsTitle: "City & Tourism Telemetry",
    analyticsSub: "B2B / Municipal dashboard for managing tourist flow & infrastructure load",
    kpi1Title: "Weekly Visitors",
    kpi1Sub: "+14.2% vs last week",
    kpi2Title: "Peak Hours",
    kpi2Sub: "Castle Courtyard & Town Hall",
    kpi3Title: "AI Route Adoption",
    kpi3Sub: "+8.5% crowd balancing",
    kpi4Title: "Avg. Stay Duration",
    kpi4Sub: "+35 min with audio guide",
    chartTitle: "Hourly Visitor Load Distribution",
    chartSub: "Real-time sensor & ticket aggregation",
    zones: ["OLD TOWN CENTER", "CASTLE PARK", "ALBA LANDSCAPE PARK"],
    cats: { HERITAGE: "HERITAGE", PARK: "PARK", GASTRO: "GASTRO" }
  },
  ru: {
    brandSub: "Умный туризм и городская телеметрия",
    navMap: "◈ Интерактивная карта",
    navPlanner: "✦ AI-конструктор маршрута",
    navAnalytics: "▤ Аналитика и телеметрия",
    liveLoc: "Телеметрия • Несвиж, BY",
    activeVis: "Активные туристы",
    avgLoad: "Ср. нагрузка",
    protoBy: "Продукт и AI-прототип:",
    mapTitle: "Культурная карта Несвижа",
    mapSub: "Загруженность локаций в реальном времени, аудиогид и маршруты",
    filterAll: "Все места (6)",
    filterHeritage: "Архитектура",
    filterPark: "Парки и природа",
    filterGastro: "Гастрономия",
    simTitle: "СИМУЛЯЦИЯ ЗАГРУЗКИ ПО ВРЕМЕНИ",
    simTipCalm: "✦ AI-совет: низкая загрузка во всех исторических локациях.",
    simTipPeak: "✦ AI-совет: пик у Замка. Лучше начать прогулку с парка Альба.",
    crowdLabel: "Загруженность",
    visitLabel: "Время осмотра",
    addRoute: "+ В AI-маршрут",
    centerMap: "Центрировать",
    audioBtn: "▶ Слушать AI-аудиогид",
    plannerTitle: "Умный AI-конструктор маршрутов",
    plannerSub: "Персональные пешие маршруты с учётом загруженности и времени",
    cfgTitle: "Параметры прогулки",
    availTime: "Свободное время:",
    paceLabel: "Темп и интересы",
    modeClassic: "Классический маршрут",
    modeRelaxed: "Парки и неспешная прогулка",
    modeFast: "Экспресс 90 мин",
    genBtn: "✦ Собрать оптимальный AI-маршрут",
    recTitle: "Рекомендуемый маршрут",
    analyticsTitle: "Городская и туристическая телеметрия",
    analyticsSub: "B2B / муниципальный дашборд управления турпотоком и нагрузкой",
    kpi1Title: "Посетителей за неделю",
    kpi1Sub: "+14.2% к прошлой неделе",
    kpi2Title: "Пиковые часы",
    kpi2Sub: "Двор Замка и Ратушная площадь",
    kpi3Title: "Использование AI-маршрутов",
    kpi3Sub: "+8.5% балансировка потока",
    kpi4Title: "Среднее время визита",
    kpi4Sub: "+35 мин с аудиогидом",
    chartTitle: "Почасовое распределение нагрузки",
    chartSub: "Агрегация данных с датчиков и билетных систем",
    zones: ["ИСТОРИЧЕСКИЙ ЦЕНТР", "ЗАМКОВЫЙ ПАРК", "ПАРК АЛЬБА"],
    cats: { HERITAGE: "АРХИТЕКТУРА", PARK: "ПАРК", GASTRO: "ГАСТРОНОМИЯ" }
  }
};

function applyLanguage(lang) {
  APP_STATE.lang = lang;
  const t = DICT[lang];
  const isRu = lang === 'ru';

  document.querySelectorAll('.lang-btn').forEach(b => {
    const active = b.dataset.lang === lang;
    b.style.borderColor = active ? 'rgba(255,214,0,0.4)' : 'rgba(255,255,255,0.1)';
    b.style.background = active ? 'rgba(255,214,0,0.14)' : 'transparent';
    b.style.color = active ? '#FFD600' : '#8B90A0';
  });

  // Сайдбар
  const brandP = document.querySelector('.brand p');
  if (brandP) brandP.textContent = t.brandSub;

  const navBtns = document.querySelectorAll('.nav-btn');
  if (navBtns[0]) navBtns[0].textContent = t.navMap;
  if (navBtns[1]) navBtns[1].textContent = t.navPlanner;
  if (navBtns[2]) navBtns[2].textContent = t.navAnalytics;

  const statusSpan = document.querySelector('.status-row span:last-child');
  if (statusSpan) statusSpan.textContent = t.liveLoc;

  const miniSmalls = document.querySelectorAll('.kpi-mini-grid small');
  if (miniSmalls[0]) miniSmalls[0].textContent = t.activeVis;
  if (miniSmalls[1]) miniSmalls[1].textContent = t.avgLoad;

  const footerSpan = document.querySelector('.sidebar-footer span');
  if (footerSpan) footerSpan.textContent = t.protoBy;

  // Заголовки экранов и фильтры
  const h2s = document.querySelectorAll('.topbar h2');
  const ps = document.querySelectorAll('.topbar p');
  if (h2s[0]) h2s[0].textContent = t.mapTitle;
  if (ps[0]) ps[0].textContent = t.mapSub;
  if (h2s[1]) h2s[1].textContent = t.plannerTitle;
  if (ps[1]) ps[1].textContent = t.plannerSub;
  if (h2s[2]) h2s[2].textContent = t.analyticsTitle;
  if (ps[2]) ps[2].textContent = t.analyticsSub;

  const pills = document.querySelectorAll('.pill');
  if (pills[0]) pills[0].textContent = t.filterAll;
  if (pills[1]) pills[1].textContent = t.filterHeritage;
  if (pills[2]) pills[2].textContent = t.filterPark;
  if (pills[3]) pills[3].textContent = t.filterGastro;

  // Симулятор и карточка на карте
  const simSpan = document.querySelector('#map-viewport span');
  if (simSpan) simSpan.textContent = t.simTitle;
  const aiTip = document.getElementById('ai-crowd-tip');
  if (aiTip) aiTip.textContent = t.simTipCalm;

  const metricSpans = document.querySelectorAll('.metric-box span');
  if (metricSpans[0]) metricSpans[0].textContent = t.crowdLabel;
  if (metricSpans[1]) metricSpans[1].textContent = t.visitLabel;

  document.getElementById('add-to-route-btn').textContent = t.addRoute;
  document.getElementById('focus-spot-btn').textContent = t.centerMap;
  const audioBtn = document.getElementById('ai-audio-btn');
  if (audioBtn) audioBtn.textContent = t.audioBtn;

  // Зоны и пины на карте
  const svgTexts = document.querySelectorAll('#nesvizh-svg > text');
  svgTexts.forEach((el, i) => { if (t.zones[i]) el.textContent = t.zones[i]; });
  if (typeof renderPins === 'function') renderPins();

  // Выбранная карточка
  const s = APP_STATE.selectedSpot;
  document.getElementById('drawer-category').textContent = t.cats[s.category.toUpperCase()] || s.category.toUpperCase();
  document.getElementById('drawer-title').textContent = isRu ? s.name_ru : s.name;
  document.getElementById('drawer-desc').textContent = isRu ? s.desc_ru : s.desc;
  document.getElementById('drawer-load').textContent = isRu ? s.load_ru : s.load;
  document.getElementById('drawer-time').textContent = isRu ? s.time_ru : s.time;

  // Экран AI-конструктора
  const plannerH3 = document.querySelectorAll('#ai-planner h3');
  if (plannerH3[0]) plannerH3[0].textContent = t.cfgTitle;
  if (plannerH3[1]) plannerH3[1].textContent = t.recTitle;

  const fieldLabels = document.querySelectorAll('#ai-planner .field-label');
  if (fieldLabels[0]) {
    const hrs = document.getElementById('duration-slider').value;
    fieldLabels[0].innerHTML = `${t.availTime} <strong id="duration-val">${hrs} ${isRu ? 'ч.' : (hrs > 1 ? 'Hours' : 'Hour')}</strong>`;
  }
  if (fieldLabels[1]) fieldLabels[1].textContent = t.paceLabel;

  const modeBtns = document.querySelectorAll('.mode-btn');
  if (modeBtns[0]) modeBtns[0].textContent = t.modeClassic;
  if (modeBtns[1]) modeBtns[1].textContent = t.modeRelaxed;
  if (modeBtns[2]) modeBtns[2].textContent = t.modeFast;
  document.getElementById('generate-route-btn').textContent = t.genBtn;
  if (typeof renderTimeline === 'function') renderTimeline();

  // Экран аналитики
  const kpiCards = document.querySelectorAll('.kpi-card');
  const kpiTexts = [
    [t.kpi1Title, t.kpi1Sub],
    [t.kpi2Title, t.kpi2Sub],
    [t.kpi3Title, t.kpi3Sub],
    [t.kpi4Title, t.kpi4Sub]
  ];
  kpiCards.forEach((card, i) => {
    if (kpiTexts[i]) {
      card.querySelector('span').textContent = kpiTexts[i][0];
      card.querySelector('small').textContent = kpiTexts[i][1];
    }
  });
  const chartH3 = document.querySelector('.chart-panel h3');
  const chartSub = document.querySelector('.chart-panel .muted');
  if (chartH3) chartH3.textContent = t.chartTitle;
  if (chartSub) chartSub.textContent = t.chartSub;
  if (typeof initPlanner === 'function') initPlanner();
  if (document.getElementById('analytics-view').classList.contains('active') && typeof renderChart === 'function') renderChart();

}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.onclick = () => applyLanguage(btn.dataset.lang);
});

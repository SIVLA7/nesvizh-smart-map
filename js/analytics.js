const ANALYTICS_DATA = {
  today: {
    visitors: "2,840", visitorsSub: "+11.4% vs yesterday",
    peak: "13:00 – 16:00", peakSub: "Castle Courtyard & Town Hall",
    adoption: "44.2%", adoptionSub: "+9.1% crowd balancing",
    stay: "3h 50m", staySub: "+28 min with audio guide",
    bars: [
      { label: '10:00', val: 32, count: 180 },
      { label: '11:00', val: 54, count: 310 },
      { label: '12:00', val: 76, count: 440 },
      { label: '13:00', val: 92, count: 560 },
      { label: '14:00', val: 98, count: 610 },
      { label: '15:00', val: 85, count: 490 },
      { label: '16:00', val: 68, count: 380 },
      { label: '17:00', val: 45, count: 240 },
      { label: '18:00', val: 28, count: 140 }
    ]
  },
  week: {
    visitors: "18,640", visitorsSub: "+14.2% vs last week",
    peak: "Sat – Sun", peakSub: "12:00 – 17:00 Peak Window",
    adoption: "41.8%", adoptionSub: "+8.5% crowd balancing",
    stay: "4h 15m", staySub: "+35 min with audio guide",
    bars: [
      { label: 'Mon', val: 38, count: 1650 },
      { label: 'Tue', val: 42, count: 1820 },
      { label: 'Wed', val: 49, count: 2140 },
      { label: 'Thu', val: 55, count: 2390 },
      { label: 'Fri', val: 74, count: 3120 },
      { label: 'Sat', val: 96, count: 4180 },
      { label: 'Sun', val: 88, count: 3340 }
    ]
  },
  month: {
    visitors: "74,920", visitorsSub: "+19.6% YoY growth",
    peak: "Weekends", peakSub: "Cultural Festivals & Tours",
    adoption: "46.5%", adoptionSub: "+12.0% route dispersion",
    stay: "4h 30m", staySub: "+42 min with audio guide",
    bars: [
      { label: 'W1', val: 62, count: 15800 },
      { label: 'W2', val: 78, count: 18900 },
      { label: 'W3', val: 85, count: 19420 },
      { label: 'W4', val: 94, count: 20800 }
    ]
  }
};

let currentPeriod = 'today';

function renderChart() {
  const screen = document.getElementById('analytics-view');
  if (!screen) return;
  const isRu = APP_STATE.lang === 'ru';
  const d = ANALYTICS_DATA[currentPeriod];

  screen.innerHTML = `
    <header class="topbar">
      <div>
        <h2>${isRu ? 'Городская и туристическая телеметрия' : 'City & Tourism Telemetry'}</h2>
        <p>${isRu ? 'B2B / муниципальный дашборд управления турпотоком и нагрузкой' : 'B2B / Municipal dashboard for managing tourist flow & infrastructure load'}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="period-btn" data-p="today" style="padding:7px 13px;border-radius:8px;border:1px solid ${currentPeriod === 'today' ? '#FFD600' : 'rgba(255,255,255,0.1)'};background:${currentPeriod === 'today' ? '#FFD600' : '#11131B'};color:${currentPeriod === 'today' ? '#000' : '#8B90A0'};font-weight:700;font-size:12px;cursor:pointer;">
          ${isRu ? 'Сегодня' : 'Today'}
        </button>
        <button class="period-btn" data-p="week" style="padding:7px 13px;border-radius:8px;border:1px solid ${currentPeriod === 'week' ? '#FFD600' : 'rgba(255,255,255,0.1)'};background:${currentPeriod === 'week' ? '#FFD600' : '#11131B'};color:${currentPeriod === 'week' ? '#000' : '#8B90A0'};font-weight:700;font-size:12px;cursor:pointer;">
          ${isRu ? '7 дней' : '7 Days'}
        </button>
        <button class="period-btn" data-p="month" style="padding:7px 13px;border-radius:8px;border:1px solid ${currentPeriod === 'month' ? '#FFD600' : 'rgba(255,255,255,0.1)'};background:${currentPeriod === 'month' ? '#FFD600' : '#11131B'};color:${currentPeriod === 'month' ? '#000' : '#8B90A0'};font-weight:700;font-size:12px;cursor:pointer;">
          ${isRu ? '30 дней' : '30 Days'}
        </button>
        <button id="export-csv-btn" class="btn-secondary" style="padding:7px 12px;font-size:12px;border-color:rgba(255,214,0,0.35);color:#FFD600;">
          ↓ ${isRu ? 'Экспорт CSV' : 'Export CSV'}
        </button>
      </div>
    </header>
    <div class="kpi-cards">
      <div class="kpi-card">
        <span>${isRu ? 'Посетители' : 'Visitors'}</span>
        <strong>${d.visitors}</strong>
        <small class="up">${d.visitorsSub}</small>
      </div>
      <div class="kpi-card">
        <span>${isRu ? 'Пиковая нагрузка' : 'Peak Window'}</span>
        <strong>${d.peak}</strong>
        <small>${d.peakSub}</small>
      </div>
      <div class="kpi-card">
        <span>${isRu ? 'Вовлечённость в AI-гид' : 'AI Route Adoption'}</span>
        <strong>${d.adoption}</strong>
        <small class="up">${d.adoptionSub}</small>
      </div>
      <div class="kpi-card">
        <span>${isRu ? 'Среднее время в городе' : 'Avg. Stay Duration'}</span>
        <strong>${d.stay}</strong>
        <small class="up">${d.staySub}</small>
      </div>
    </div>

    <div style="display:grid;grid-template-columns: 1.4fr 1fr;gap:20px;flex:1;">
      <div class="panel-box chart-panel">
        <div class="route-header">
          <h3>${isRu ? 'Динамика потока туристов' : 'Visitor Flow Distribution'}</h3>
          <span style="font-size:11px;color:#8B90A0;">${isRu ? 'Наведите на столбец' : 'Hover bars for details'}</span>
        </div>
        <div class="bar-chart" id="bar-chart" style="height:210px;">
          ${d.bars.map(b => `
            <div class="bar-col" title="${b.label}: ${b.count} visitors (${b.val}% load)" style="position:relative;cursor:pointer;">
              <small style="font-size:10px;color:#FFD600;font-weight:700;">${b.val}%</small>
              <div class="bar-fill" style="height: 0%" data-target="${b.val}%"></div>
              <span>${b.label}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="panel-box" style="display:flex;flex-direction:column;gap:12px;">
        <div class="route-header" style="margin-bottom:4px;">
          <h3>${isRu ? 'Статус датчиков и зон' : 'Zone Load & IoT Sensors'}</h3>
          <span style="font-size:11px;color:#00E676;">● 6/6 Online</span>
        </div>
        ${SPOTS.map(spot => {
          const pct = parseInt(spot.load, 10) || 50;
          const color = pct > 70 ? '#FF5252' : pct > 45 ? '#FFD600' : '#00E676';
          return `
            <div style="background:#181B26;padding:10px 12px;border-radius:8px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
                <span style="font-weight:600;">${isRu ? spot.shortName_ru : spot.shortName}</span>
                <strong style="color:${color};">${pct}%</strong>
              </div>
              <div style="width:100%;height:5px;background:rgba(255,255,255,0.08);border-radius:4px;overflow:hidden;">
                <div style="width:${pct}%;height:100%;background:${color};border-radius:4px;"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.height = bar.dataset.target;
    });
  }, 60);

  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.onclick = () => {
      currentPeriod = btn.dataset.p;
      renderChart();
    };
  });

  const exportBtn = document.getElementById('export-csv-btn');
  if (exportBtn) {
    exportBtn.onclick = () => {
      const csvRows = [
        ['Location', 'Category', 'Current_Load', 'Est_Visit_Time'],
        ...SPOTS.map(s => [s.name, s.category, s.load, s.time])
      ];
      const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
      const link = document.createElement('a');
      link.setAttribute('href', encodeURI(csvContent));
      link.setAttribute('download', `nesvizh_telemetry_${currentPeriod}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
  }
}

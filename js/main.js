// Переключение экранов
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(btn.dataset.tab).classList.add('active');

    if (btn.dataset.tab === 'analytics-view') renderChart();
  };
});

// Фильтры точек на карте
document.querySelectorAll('.pill').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    APP_STATE.activeFilter = btn.dataset.filter;
    renderPins();
  };
});

// Кнопки в карточке локации
document.getElementById('focus-spot-btn').onclick = () => {
  APP_STATE.zoom = 1.45;
  APP_STATE.panX = (500 - APP_STATE.selectedSpot.x) * 0.6;
  APP_STATE.panY = (350 - APP_STATE.selectedSpot.y) * 0.6;
  updateMapTransform();
};

document.getElementById('add-to-route-btn').onclick = () => {
  if (!APP_STATE.customRoute.find(s => s.id === APP_STATE.selectedSpot.id)) {
    APP_STATE.customRoute.push(APP_STATE.selectedSpot);
    drawRouteLine();
    renderTimeline();
  }
  const btn = document.getElementById('add-to-route-btn');
  btn.textContent = 'Added to Route ✓';
  setTimeout(() => { btn.textContent = '+ Add to AI Route'; }, 1500);
};

// Запуск всех модулей
initInteractiveMap();
initPlanner();

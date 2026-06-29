let _pain = null;
let _mood = null;

function buildPainGrid() {
  const g = document.getElementById('pain-grid');
  g.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pain-btn p${painClass(i)}`;
    b.textContent = i;
    b.onclick = () => pickPain(i, b);
    g.appendChild(b);
  }
}

function pickPain(val, btn) {
  document.querySelectorAll('.pain-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  _pain = val;
  document.getElementById('dl-pain').value = val;
}

function pickMood(btn, mood) {
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  _mood = mood;
  document.getElementById('dl-mood').value = mood;
}

function renderDailyLog() {
  const logs = (load('daily') || []).slice().reverse();
  const el   = document.getElementById('daily-list');

  if (!logs.length) {
    el.innerHTML = '<div class="empty"><div class="ei">📓</div><p>No entries yet.</p></div>';
    return;
  }

  const swellClass = { None: 'sw-none', Mild: 'sw-mild', Moderate: 'sw-moderate', Severe: 'sw-severe' };

  el.innerHTML = logs.map(d => {
    const pc    = d.pain ? `pain-inline-${painClass(d.pain)}` : '';
    const swCls = swellClass[d.swelling] || '';
    return `
    <div class="log-entry">
      <div class="le-header">
        <div class="le-date">${fmtDate(d.date)}</div>
        <button class="del-btn" onclick="del('daily',${d.id})">🗑</button>
      </div>
      ${d.pain     ? `<div class="le-row">🔥 Pain: <span class="${pc}">${d.pain}/10</span></div>` : ''}
      ${d.mood     ? `<div class="le-row">😊 Mood: <strong>${esc(d.mood)}</strong></div>` : ''}
      ${d.swelling ? `<div class="le-row">💧 Swelling: <span class="${swCls}">${esc(d.swelling)}</span></div>` : ''}
      ${d.notes    ? `<div class="le-note">${esc(d.notes)}</div>` : ''}
    </div>`;
  }).join('');
}

function addDailyLog() {
  const date = document.getElementById('dl-date').value;
  if (!date) { toast('Please select a date'); return; }

  const log = {
    id:       Date.now(),
    date,
    pain:     _pain,
    mood:     _mood,
    swelling: document.getElementById('dl-swell').value,
    notes:    document.getElementById('dl-notes').value.trim()
  };

  const logs = load('daily') || [];
  logs.push(log);
  save('daily', logs);

  // Reset form state
  _pain = null;
  _mood = null;
  document.getElementById('dl-pain').value  = '';
  document.getElementById('dl-mood').value  = '';
  document.getElementById('dl-swell').value = '';
  document.getElementById('dl-notes').value = '';
  document.querySelectorAll('.pain-btn').forEach(b => b.classList.remove('selected'));
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));

  renderDailyLog();
  toast('Daily log saved ✓');
}

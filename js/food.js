const MEAL_ICON = {
  'Breakfast':          '🌅',
  'Mid-Morning Snack':  '🍎',
  'Lunch':              '🍱',
  'Evening Snack':      '☕',
  'Dinner':             '🌙',
  'Bedtime Snack':      '🌛'
};

function renderFoodLog() {
  const logs = (load('food') || []).slice().reverse();
  const el   = document.getElementById('food-list');

  if (!logs.length) {
    el.innerHTML = '<div class="empty"><div class="ei">🥗</div><p>No meals logged yet.</p></div>';
    return;
  }

  el.innerHTML = logs.map(f => `
    <div class="log-entry">
      <div class="le-header">
        <div>
          <div class="le-date">${fmtDate(f.date)}</div>
          <div class="le-name">${MEAL_ICON[f.meal] || '🍽'} ${esc(f.meal)}</div>
        </div>
        <button class="del-btn" onclick="del('food',${f.id})">🗑</button>
      </div>
      ${f.items ? `<div class="le-row">🍽 ${esc(f.items)}</div>` : ''}
      ${f.supps ? `<div class="le-row">💊 Supplements: ${esc(f.supps)}</div>` : ''}
      ${f.notes ? `<div class="le-note">${esc(f.notes)}</div>` : ''}
    </div>
  `).join('');
}

function addFoodLog() {
  const date  = document.getElementById('food-date').value;
  const items = document.getElementById('food-items').value.trim();
  if (!date)  { toast('Please select a date');          return; }
  if (!items) { toast('Please enter what was eaten');   return; }

  const log = {
    id:    Date.now(),
    date,
    meal:  document.getElementById('food-meal').value,
    items,
    supps: document.getElementById('food-supps').value.trim(),
    notes: document.getElementById('food-notes').value.trim()
  };

  const logs = load('food') || [];
  logs.push(log);
  save('food', logs);

  ['food-items', 'food-supps', 'food-notes'].forEach(id => {
    document.getElementById(id).value = '';
  });
  renderFoodLog();
  toast('Meal logged ✓');
}

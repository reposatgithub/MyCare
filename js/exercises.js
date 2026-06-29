function renderExercises() {
  const exs = load('exs') || [];
  const el  = document.getElementById('exercises-list');

  if (!exs.length) {
    el.innerHTML = '<div class="empty"><div class="ei">🏃</div><p>No exercises added yet.</p></div>';
    return;
  }

  el.innerHTML = exs.map(e => `
    <div class="log-entry">
      <div class="le-header">
        <div>
          <div class="le-name">${esc(e.name)}</div>
          <div style="font-size:13px;color:#888;margin-top:2px;">${esc(e.cat)}</div>
        </div>
        <button class="del-btn" onclick="del('exs',${e.id})">🗑</button>
      </div>
      <div class="le-row">🔄 ${esc(e.sets)} sets × ${esc(e.reps)} &nbsp;·&nbsp; ${esc(e.freq)}</div>
      ${e.notes ? `<div class="le-note">${esc(e.notes)}</div>` : ''}
    </div>
  `).join('');
}

function addExercise() {
  const name = document.getElementById('ex-name').value.trim();
  if (!name) { toast('Exercise name is required'); return; }

  const ex = {
    id:    Date.now(),
    name,
    cat:   document.getElementById('ex-cat').value,
    freq:  document.getElementById('ex-freq').value,
    sets:  document.getElementById('ex-sets').value.trim() || '—',
    reps:  document.getElementById('ex-reps').value.trim() || '—',
    notes: document.getElementById('ex-notes').value.trim()
  };

  const exs = load('exs') || [];
  exs.push(ex);
  save('exs', exs);

  ['ex-name', 'ex-sets', 'ex-reps', 'ex-notes'].forEach(id => {
    document.getElementById(id).value = '';
  });
  renderExercises();
  toast('Exercise added ✓');
}

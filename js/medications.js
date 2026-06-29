function renderMedications() {
  const meds = load('meds') || [];
  const el   = document.getElementById('medications-list');

  if (!meds.length) {
    el.innerHTML = '<div class="empty"><div class="ei">💊</div><p>No medications added yet.</p></div>';
    return;
  }

  el.innerHTML = meds.map(m => `
    <div class="log-entry">
      <div class="le-header">
        <div class="le-name">${esc(m.name)}</div>
        <button class="del-btn" onclick="del('meds',${m.id})">🗑</button>
      </div>
      <div class="le-row">💊 ${esc(m.dose)} · ${esc(m.freq)}</div>
      ${m.doctor ? `<div class="le-row">👨‍⚕️ ${esc(m.doctor)}</div>` : ''}
      ${m.notes  ? `<div class="le-note">${esc(m.notes)}</div>` : ''}
    </div>
  `).join('');
}

function addMedication() {
  const name = document.getElementById('med-name').value.trim();
  if (!name) { toast('Medication name is required'); return; }

  const med = {
    id:     Date.now(),
    name,
    dose:   document.getElementById('med-dose').value.trim(),
    freq:   document.getElementById('med-freq').value,
    doctor: document.getElementById('med-doctor').value.trim(),
    notes:  document.getElementById('med-notes').value.trim()
  };

  const meds = load('meds') || [];
  meds.push(med);
  save('meds', meds);

  ['med-name', 'med-dose', 'med-notes'].forEach(id => {
    document.getElementById(id).value = '';
  });
  renderMedications();
  toast('Medication added ✓');
}

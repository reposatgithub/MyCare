function renderPrescriptions() {
  const rxs = load('rx') || [];
  const el  = document.getElementById('prescriptions-list');

  if (!rxs.length) {
    el.innerHTML = '<div class="empty"><div class="ei">📋</div><p>No prescriptions added yet.</p></div>';
    return;
  }

  el.innerHTML = rxs.slice().reverse().map(rx => {
    const statusLabel = rx.status === 'onhold'
      ? 'On Hold'
      : rx.status.charAt(0).toUpperCase() + rx.status.slice(1);
    return `
    <div class="log-entry">
      <div class="le-header">
        <div>
          <div class="le-name">${esc(rx.name)}</div>
          <span class="badge badge-${rx.status}">${statusLabel}</span>
        </div>
        <button class="del-btn" onclick="del('rx',${rx.id})">🗑</button>
      </div>
      ${(rx.strength || rx.form) ? `<div class="le-row">💊 ${esc(rx.strength)} ${esc(rx.form)}</div>` : ''}
      ${rx.dosage ? `<div class="le-row">📝 ${esc(rx.dosage)}</div>` : ''}
      ${rx.doctor ? `<div class="le-row">👨‍⚕️ ${esc(rx.doctor)}</div>` : ''}
      <div style="display:flex;gap:16px;margin-top:6px;flex-wrap:wrap;">
        ${rx.rxDate ? `<div style="font-size:14px;color:#777;">Prescribed: ${fmtDate(rx.rxDate)}</div>` : ''}
        ${rx.refill ? `<div style="font-size:14px;color:#e07b00;font-weight:600;">Refill: ${fmtDate(rx.refill)}</div>` : ''}
      </div>
    </div>`;
  }).join('');
}

function addPrescription() {
  const name = document.getElementById('rx-name').value.trim();
  if (!name) { toast('Drug name is required'); return; }

  const rx = {
    id:       Date.now(),
    name,
    strength: document.getElementById('rx-strength').value.trim(),
    form:     document.getElementById('rx-form').value,
    dosage:   document.getElementById('rx-dosage').value.trim(),
    doctor:   document.getElementById('rx-doctor').value.trim(),
    rxDate:   document.getElementById('rx-date').value,
    refill:   document.getElementById('rx-refill').value,
    status:   document.getElementById('rx-status').value
  };

  const rxs = load('rx') || [];
  rxs.push(rx);
  save('rx', rxs);

  ['rx-name', 'rx-strength', 'rx-dosage', 'rx-date', 'rx-refill'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('rx-status').value = 'active';
  renderPrescriptions();
  toast('Prescription added ✓');
}

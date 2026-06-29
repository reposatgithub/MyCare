function renderVitalsSummary() {
  const vitals = load('vitals') || [];
  const el = document.getElementById('vitals-summary');
  if (!vitals.length) { el.innerHTML = ''; return; }

  const l  = vitals[vitals.length - 1]; // latest (array sorted by date)
  const bc = bpClass(l.sys, l.dia);

  el.innerHTML = `
    <div class="summary-card bl-${bc}">
      <div class="sc-label">Blood Pressure</div>
      <div class="sc-value bp-${bc}">${l.sys}/${l.dia}</div>
      <div class="sc-sub">${bpLabel(l.sys, l.dia)} · ${fmtDate(l.date)}</div>
    </div>
    <div class="summary-card">
      <div class="sc-label">Pulse</div>
      <div class="sc-value" style="color:#14517a;">${l.pulse || '—'}</div>
      <div class="sc-sub">bpm · ${fmtDate(l.date)}</div>
    </div>
    ${l.weight ? `
    <div class="summary-card">
      <div class="sc-label">Weight</div>
      <div class="sc-value" style="color:#555;">${l.weight}</div>
      <div class="sc-sub">kg · ${fmtDate(l.date)}</div>
    </div>` : ''}
    ${l.sugar ? `
    <div class="summary-card">
      <div class="sc-label">Blood Sugar</div>
      <div class="sc-value" style="color:#e07b00;">${l.sugar}</div>
      <div class="sc-sub">mg/dL · ${fmtDate(l.date)}</div>
    </div>` : ''}`;
}

function renderVitalsList() {
  const vitals = (load('vitals') || []).slice().reverse();
  const el = document.getElementById('vitals-list');

  if (!vitals.length) {
    el.innerHTML = '<div class="empty"><div class="ei">📊</div><p>No readings yet. Add one above.</p></div>';
    return;
  }

  el.innerHTML = vitals.map(v => {
    const bc = bpClass(v.sys, v.dia);
    return `
    <div class="log-entry bl-${bc}">
      <div class="le-header">
        <div>
          <div class="le-date">${fmtDate(v.date)}</div>
          <div class="bp-${bc}" style="font-size:24px;font-weight:700;">
            ${v.sys}/${v.dia} <span style="font-size:15px;font-weight:500;">mmHg</span>
          </div>
        </div>
        <button class="del-btn" onclick="del('vitals',${v.id})">🗑</button>
      </div>
      <div class="le-row">${bpLabel(v.sys, v.dia)}</div>
      ${v.pulse  ? `<div class="le-row">💓 Pulse: <strong>${esc(v.pulse)} bpm</strong></div>` : ''}
      ${v.weight ? `<div class="le-row">⚖️ Weight: <strong>${esc(v.weight)} kg</strong></div>` : ''}
      ${v.sugar  ? `<div class="le-row">🩸 Blood Sugar: <strong>${esc(v.sugar)} mg/dL</strong></div>` : ''}
    </div>`;
  }).join('');
}

function addVital() {
  const date   = document.getElementById('v-date').value;
  const sys    = parseInt(document.getElementById('v-sys').value);
  const dia    = parseInt(document.getElementById('v-dia').value);
  const pulse  = document.getElementById('v-pulse').value.trim();
  const weight = document.getElementById('v-wt').value.trim();
  const sugar  = document.getElementById('v-sugar').value.trim();

  if (!date)                           { toast('Please select a date');               return; }
  if (isNaN(sys) || sys < 60 || sys > 260) { toast('Enter a valid Systolic BP (60–260)'); return; }
  if (isNaN(dia) || dia < 40 || dia > 150) { toast('Enter a valid Diastolic BP (40–150)'); return; }

  const vitals = load('vitals') || [];
  vitals.push({ id: Date.now(), date, sys, dia, pulse, weight, sugar });
  vitals.sort((a, b) => a.date.localeCompare(b.date));
  save('vitals', vitals);

  ['v-sys', 'v-dia', 'v-pulse', 'v-wt', 'v-sugar'].forEach(id => {
    document.getElementById(id).value = '';
  });
  renderVitalsSummary();
  renderVitalsList();
  toast('Vitals saved ✓');
}

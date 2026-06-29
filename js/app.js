/* ── Delete entry ── */
function del(section, id) {
  if (!confirm('Delete this entry?')) return;
  const arr = (load(section) || []).filter(x => x.id !== id);
  save(section, arr);

  const refresh = {
    vitals: () => { renderVitalsSummary(); renderVitalsList(); },
    rx:     renderPrescriptions,
    meds:   renderMedications,
    exs:    renderExercises,
    food:   renderFoodLog,
    daily:  renderDailyLog
  };
  if (refresh[section]) refresh[section]();
  toast('Entry deleted');
}

/* ── Export all data as plain text ── */
function exportData() {
  const profile = load('profile') || {};
  const vitals  = load('vitals')  || [];
  const rxs     = load('rx')      || [];
  const meds    = load('meds')    || [];
  const exs     = load('exs')     || [];
  const food    = load('food')    || [];
  const daily   = load('daily')   || [];

  const line = '='.repeat(44);
  let t = `${line}\nMYCARE – PATIENT HEALTH RECORD\nExported: ${new Date().toLocaleString()}\n${line}\n\n`;

  t += `--- PROFILE ---\n`;
  t += `Name:       ${profile.name      || 'Not set'}\n`;
  t += `Age:        ${profile.age       || 'Not set'} yrs  |  Gender: ${profile.gender || 'Not set'}\n`;
  t += `Weight:     ${profile.weight    ? profile.weight + ' kg' : 'Not set'}\n`;
  t += `Diagnosis:  ${profile.diagnosis || 'Not set'}\n`;
  const docParts = [profile.docName, profile.docClinic, profile.docPhone].filter(Boolean);
  t += `Doctor:     ${docParts.length ? docParts.join('  |  ') : 'Not set'}\n`;
  t += `Allergies:  ${profile.allergies || 'None known'}\n`;
  t += `Notes:      ${profile.notes     || '—'}\n\n`;

  t += `--- VITALS (${vitals.length} readings) ---\n`;
  vitals.slice().reverse().forEach(v => {
    t += `${v.date}: BP ${v.sys}/${v.dia} mmHg`;
    if (v.pulse)  t += `  Pulse ${v.pulse} bpm`;
    if (v.weight) t += `  Wt ${v.weight} kg`;
    if (v.sugar)  t += `  Sugar ${v.sugar} mg/dL`;
    t += `  [${bpLabel(v.sys, v.dia).replace(/[🔴🟡🟢]/g, '').trim()}]\n`;
  });
  t += '\n';

  t += `--- PRESCRIPTIONS (${rxs.length}) ---\n`;
  rxs.forEach(rx => {
    t += `${rx.name}`;
    if (rx.strength) t += ` ${rx.strength}`;
    if (rx.form)     t += ` (${rx.form})`;
    t += ` | ${rx.status.toUpperCase()}`;
    if (rx.dosage)   t += ` | ${rx.dosage}`;
    if (rx.doctor)   t += ` | ${rx.doctor}`;
    if (rx.rxDate)   t += ` | Rx: ${rx.rxDate}`;
    if (rx.refill)   t += ` | Refill: ${rx.refill}`;
    t += '\n';
  });
  t += '\n';

  t += `--- MEDICATIONS (${meds.length}) ---\n`;
  meds.forEach(m => {
    t += `${m.name} | ${m.dose} | ${m.freq}`;
    if (m.doctor) t += ` | ${m.doctor}`;
    if (m.notes)  t += ` | ${m.notes}`;
    t += '\n';
  });
  t += '\n';

  t += `--- EXERCISES (${exs.length}) ---\n`;
  exs.forEach(e => {
    t += `${e.name} (${e.cat}) | ${e.sets} sets × ${e.reps} | ${e.freq}`;
    if (e.notes) t += ` | ${e.notes}`;
    t += '\n';
  });
  t += '\n';

  t += `--- FOOD LOG (${food.length} entries) ---\n`;
  food.slice().reverse().forEach(f => {
    t += `${f.date} ${f.meal}: ${f.items}`;
    if (f.supps) t += ` | Supplements: ${f.supps}`;
    if (f.notes) t += ` | ${f.notes}`;
    t += '\n';
  });
  t += '\n';

  t += `--- DAILY LOG (${daily.length} entries) ---\n`;
  daily.slice().reverse().forEach(d => {
    t += `${d.date}:`;
    if (d.pain)     t += ` Pain ${d.pain}/10`;
    if (d.mood)     t += ` | Mood: ${d.mood}`;
    if (d.swelling) t += ` | Swelling: ${d.swelling}`;
    if (d.notes)    t += ` | ${d.notes}`;
    t += '\n';
  });

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(t)
      .then(() => toast('Copied to clipboard ✓'))
      .catch(() => fallbackCopy(t));
  } else {
    fallbackCopy(t);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand('copy');
    toast('Copied to clipboard ✓');
  } catch (e) {
    toast('Could not copy – try a desktop browser');
  }
  document.body.removeChild(ta);
}

/* ── App init ── */
document.addEventListener('DOMContentLoaded', () => {
  initDefaults();

  // Set today's date in all date pickers
  ['v-date', 'food-date', 'dl-date'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = today();
  });

  buildPainGrid();
  renderProfile();
  renderVitalsSummary();
  renderVitalsList();
  renderPrescriptions();
  renderMedications();
  renderExercises();
  renderFoodLog();
  renderDailyLog();
});

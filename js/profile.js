function renderProfile() {
  const p = load('profile') || DEF_PROFILE;
  if (p.name) document.getElementById('hdr-sub').textContent = p.name;

  const rows = [
    ['Name',      p.name      || '— tap Edit to set —'],
    ['Age',       p.age       ? p.age + ' years' : '—'],
    ['Gender',    p.gender    || '—'],
    ['Weight',    p.weight    ? p.weight + ' kg' : '—'],
    ['Diagnosis', p.diagnosis || '—'],
    ['Allergies', p.allergies || 'None known'],
    ['Notes',     p.notes     || '—']
  ];

  document.getElementById('pf-display').innerHTML = rows.map(([l, v]) =>
    `<div class="pf-field">
       <div class="pf-label">${esc(l)}</div>
       <div class="pf-value">${esc(v)}</div>
     </div>`
  ).join('');
}

function editProfile() {
  const p = load('profile') || DEF_PROFILE;
  document.getElementById('p-name').value      = p.name      || '';
  document.getElementById('p-age').value       = p.age       || '';
  document.getElementById('p-gender').value    = p.gender    || 'Female';
  document.getElementById('p-weight').value    = p.weight    || '';
  document.getElementById('p-diagnosis').value = p.diagnosis || '';
  document.getElementById('p-allergies').value = p.allergies || '';
  document.getElementById('p-notes').value     = p.notes     || '';
  document.getElementById('pf-view').classList.add('hidden');
  document.getElementById('pf-edit').classList.remove('hidden');
}

function saveProfile() {
  save('profile', {
    name:      document.getElementById('p-name').value.trim(),
    age:       document.getElementById('p-age').value.trim(),
    gender:    document.getElementById('p-gender').value,
    weight:    document.getElementById('p-weight').value.trim(),
    diagnosis: document.getElementById('p-diagnosis').value.trim(),
    allergies: document.getElementById('p-allergies').value.trim(),
    notes:     document.getElementById('p-notes').value.trim()
  });
  cancelEditProfile();
  renderProfile();
  toast('Profile saved ✓');
}

function cancelEditProfile() {
  document.getElementById('pf-view').classList.remove('hidden');
  document.getElementById('pf-edit').classList.add('hidden');
}

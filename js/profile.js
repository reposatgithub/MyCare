function renderProfile() {
  const p = load('profile') || DEF_PROFILE;
  if (p.name) document.getElementById('hdr-sub').textContent = p.name;

  // Doctor card
  const dc = document.getElementById('doctor-card');
  if (p.docName) {
    dc.innerHTML = `
      <div class="dc-name">${esc(p.docName)}</div>
      ${p.docClinic ? `<div class="dc-info">${esc(p.docClinic)}</div>` : ''}
      ${p.docPhone  ? `<div class="dc-phone">📞 <a href="tel:${esc(p.docPhone)}">${esc(p.docPhone)}</a></div>` : ''}`;
    dc.classList.remove('hidden');
  } else {
    dc.innerHTML = '<div style="opacity:.7;font-size:15px;">No doctor added yet — tap Edit Profile to add</div>';
    dc.classList.remove('hidden');
  }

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
  document.getElementById('p-doc-name').value   = p.docName   || '';
  document.getElementById('p-doc-clinic').value = p.docClinic || '';
  document.getElementById('p-doc-phone').value  = p.docPhone  || '';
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
    notes:     document.getElementById('p-notes').value.trim(),
    docName:   document.getElementById('p-doc-name').value.trim(),
    docClinic: document.getElementById('p-doc-clinic').value.trim(),
    docPhone:  document.getElementById('p-doc-phone').value.trim()
  });
  cancelEditProfile();
  renderProfile();
  toast('Profile saved ✓');
}

function cancelEditProfile() {
  document.getElementById('pf-view').classList.remove('hidden');
  document.getElementById('pf-edit').classList.add('hidden');
}

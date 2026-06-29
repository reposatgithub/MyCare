/* ── Navigation ── */
function nav(name, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('section-' + name).classList.add('active');
  if (btn) btn.classList.add('active');
  window.scrollTo(0, 0);
}

/* ── Toast notification ── */
let _toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ── HTML escaping ── */
function esc(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ── Date formatting ── */
function fmtDate(d) {
  if (!d) return '—';
  try {
    const [y, m, dd] = d.split('-');
    const mn = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${parseInt(dd)} ${mn[parseInt(m) - 1]} ${y}`;
  } catch (e) {
    return d;
  }
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

/* ── BP classification ── */
function bpClass(sys, dia) {
  if (sys >= 140 || dia >= 90) return 'high';
  if (sys >= 120 || dia >= 80) return 'elevated';
  return 'normal';
}

function bpLabel(sys, dia) {
  const c = bpClass(sys, dia);
  return c === 'high' ? '🔴 High' : c === 'elevated' ? '🟡 Elevated' : '🟢 Normal';
}

/* ── Pain classification ── */
function painClass(p) {
  return p <= 3 ? 'g' : p <= 6 ? 'a' : 'r';
}

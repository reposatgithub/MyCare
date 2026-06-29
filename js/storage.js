const KEYS = {
  profile: 'mc_profile',
  vitals:  'mc_vitals',
  rx:      'mc_rx',
  meds:    'mc_meds',
  exs:     'mc_exs',
  food:    'mc_food',
  daily:   'mc_daily'
};

function load(k) {
  try {
    const d = localStorage.getItem(KEYS[k]);
    return d ? JSON.parse(d) : null;
  } catch (e) {
    return null;
  }
}

function save(k, v) {
  try {
    localStorage.setItem(KEYS[k], JSON.stringify(v));
  } catch (e) {
    toast('Storage error!');
  }
}

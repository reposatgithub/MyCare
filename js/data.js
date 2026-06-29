const DEF_PROFILE = {
  name:      '',
  age:       '',
  gender:    '',
  weight:    '',
  diagnosis: '',
  allergies: '',
  notes:     '',
  docName:   '',
  docClinic: '',
  docPhone:  ''
};

const SEED_MEDS   = [];
const SEED_VITALS = [];

function initDefaults() {
  if (!load('profile')) save('profile', DEF_PROFILE);
  if (!load('vitals'))  save('vitals',  SEED_VITALS);
  if (!load('rx'))      save('rx',      []);
  if (!load('meds'))    save('meds',    SEED_MEDS);
  if (!load('exs'))     save('exs',     []);
  if (!load('food'))    save('food',    []);
  if (!load('daily'))   save('daily',   []);
}

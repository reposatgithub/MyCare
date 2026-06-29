const DEF_PROFILE = {
  name: '',
  age: '65',
  gender: 'Female',
  weight: '',
  diagnosis: 'OA Knee B/L (Bilateral Osteoarthritis)',
  allergies: '',
  notes: ''
};

const SEED_MEDS = [
  { id: 1, name: 'Cartoflex',      dose: '1 tablet', freq: 'Once daily (OD)', doctor: 'Dr. Aditya Jain', notes: '' },
  { id: 2, name: 'Caldikind Plus', dose: '1 tablet', freq: 'Once daily (OD)', doctor: 'Dr. Aditya Jain', notes: '' },
  { id: 3, name: 'Neurica-NT',     dose: '1 tablet', freq: 'Once daily (OD)', doctor: 'Dr. Aditya Jain', notes: '' },
  { id: 4, name: 'Mylocal K2',     dose: '1 tablet', freq: 'Once daily (OD)', doctor: 'Dr. Aditya Jain', notes: '' },
  { id: 5, name: 'Carlyplex',      dose: '1 tablet', freq: 'Once daily (OD)', doctor: 'Dr. Aditya Jain', notes: '' },
  { id: 6, name: 'Refony-50',      dose: '1 tablet', freq: 'Once daily (OD)', doctor: 'Dr. Aditya Jain', notes: '' },
  { id: 7, name: 'PFD-10',         dose: '1 tablet', freq: 'Once daily (OD)', doctor: 'Dr. Aditya Jain', notes: '' }
];

const SEED_VITALS = [
  { id: 1000, date: '2026-06-03', sys: 130, dia: 79, pulse: '86', weight: '', sugar: '' }
];

function initDefaults() {
  if (!load('profile')) save('profile', DEF_PROFILE);
  if (!load('vitals'))  save('vitals',  SEED_VITALS);
  if (!load('rx'))      save('rx',      []);
  if (!load('meds'))    save('meds',    SEED_MEDS);
  if (!load('exs'))     save('exs',     []);
  if (!load('food'))    save('food',    []);
  if (!load('daily'))   save('daily',   []);
}

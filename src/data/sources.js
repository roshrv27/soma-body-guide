// Every outbound source used across SOMA. All links were checked before launch.
const N = 'https://www.nhs.uk/'
const C = 'https://www.csp.org.uk/conditions/'

export const SOURCES = {
  // Movement & strength
  flex: ['NHS · Strength and flexibility', N + 'live-well/exercise/how-to-improve-strength-flexibility/'],
  adult: ['NHS · Physical activity guidelines (19–64)', N + 'live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/'],
  strength: ['NHS · Strength exercises', N + 'live-well/exercise/strength-exercises/'],
  who: ['WHO · Physical activity fact sheet', 'https://www.who.int/news-room/fact-sheets/detail/physical-activity'],

  // Brain & senses
  head: ['NHS · Headaches', N + 'symptoms/headaches/'],
  concuss: ['NHS · Head injury and concussion', N + 'conditions/head-injury-and-concussion/'],
  stroke: ['NHS · Symptoms of a stroke', N + 'conditions/stroke/symptoms/'],
  sleep: ['NHS · Insomnia', N + 'conditions/insomnia/'],
  vision: ['NHS · Vision loss', N + 'conditions/vision-loss/'],
  nei: ['National Eye Institute · Keep your eyes healthy', 'https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work/keep-your-eyes-healthy'],
  teeth: ['NHS · How to keep your teeth clean', N + 'live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/'],
  gum: ['NHS · Gum disease', N + 'conditions/gum-disease/'],
  tonsil: ['NHS · Tonsillitis', N + 'conditions/tonsillitis/'],
  thyr: ['NHS · Underactive thyroid (hypothyroidism)', N + 'conditions/underactive-thyroid-hypothyroidism/'],
  thyro: ['NHS · Overactive thyroid (hyperthyroidism)', N + 'conditions/overactive-thyroid-hyperthyroidism/'],

  // Heart & circulation
  chest: ['NHS · Chest pain', N + 'symptoms/chest-pain/'],
  hattack: ['NHS · Heart attack', N + 'conditions/heart-attack/'],
  chd: ['NHS · Coronary heart disease', N + 'conditions/coronary-heart-disease/'],
  bp: ['NHS · High blood pressure', N + 'conditions/high-blood-pressure/'],
  salt: ['NHS · Salt in your diet', N + 'live-well/eat-well/food-types/salt-in-your-diet/'],
  chol: ['NHS · High cholesterol', N + 'conditions/high-cholesterol/'],
  dvt: ['NHS · Deep vein thrombosis (DVT)', N + 'conditions/deep-vein-thrombosis-dvt/'],

  // Lungs
  copd: ['NHS · Chronic obstructive pulmonary disease (COPD)', N + 'conditions/chronic-obstructive-pulmonary-disease-copd/'],
  lung: ['NHS · Symptoms of lung cancer', N + 'conditions/lung-cancer/symptoms/'],
  hicc: ['NHS · Hiccups', N + 'symptoms/hiccups/'],

  // Digestion & metabolism
  burn: ['NHS · Heartburn and acid reflux', N + 'conditions/heartburn-and-acid-reflux/'],
  indig: ['NHS · Indigestion', N + 'conditions/indigestion/'],
  ulcer: ['NHS · Stomach ulcer', N + 'conditions/stomach-ulcer/'],
  belly: ['NHS · Stomach ache', N + 'symptoms/stomach-ache/'],
  liver: ['NHS · Liver disease', N + 'conditions/liver-disease/'],
  alc: ['NHS · Alcohol units', N + 'live-well/alcohol-advice/calculating-alcohol-units/'],
  gall: ['NHS · Gallstones', N + 'conditions/gallstones/'],
  pancr: ['NHS · Acute pancreatitis', N + 'conditions/acute-pancreatitis/'],
  t2: ['NHS · Type 2 diabetes', N + 'conditions/type-2-diabetes/symptoms/'],
  spleen: ['NHS · Spleen problems and removal', N + 'tests-and-treatments/spleen-problems-and-spleen-removal/'],
  coel: ['NHS · Coeliac disease', N + 'conditions/coeliac-disease/'],
  fibre: ['NHS · How to get more fibre into your diet', N + 'live-well/eat-well/digestive-health/how-to-get-more-fibre-into-your-diet/'],
  constip: ['NHS · Constipation', N + 'conditions/constipation/'],
  bowel: ['NHS · Symptoms of bowel cancer', N + 'conditions/bowel-cancer/symptoms/'],
  append: ['NHS · Appendicitis', N + 'conditions/appendicitis/'],

  // Kidneys, bladder, hormones
  ckd: ['NHS · Chronic kidney disease', N + 'conditions/kidney-disease/'],
  stone: ['NHS · Kidney stones', N + 'conditions/kidney-stones/'],
  water: ['NHS · Water, drinks and hydration', N + 'live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/'],
  addis: ['NHS · Addison’s disease', N + 'conditions/addisons-disease/'],
  uti: ['NHS · Urinary tract infections (UTIs)', N + 'conditions/urinary-tract-infections-utis/'],
  pelvic: ['NHS · How to help a weak bladder', N + 'conditions/urinary-incontinence/10-ways-to-stop-leaks/'],

  // Bones, nerves & pain
  osteo: ['NHS · Osteoporosis', N + 'conditions/osteoporosis/'],
  oa: ['NHS · Osteoarthritis', N + 'conditions/osteoarthritis/'],
  sciat: ['NHS · Sciatica', N + 'conditions/sciatica/'],
  back: ['NHS · Back pain', N + 'conditions/back-pain/'],
  neck: ['NHS inform · Neck problems', 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/neck-problems/'],
  jaw: ['NHS · Temporomandibular disorder (TMD)', N + 'conditions/temporomandibular-disorder-tmd/'],
  shoulder: ['NHS · Shoulder pain', N + 'symptoms/shoulder-pain/'],
  elbow: ['NHS · Tennis elbow', N + 'conditions/tennis-elbow/'],
  wrist: ['NHS · Wrist pain', N + 'symptoms/hand-pain/wrist-pain/'],
  carpal: ['NHS · Carpal tunnel syndrome', N + 'conditions/carpal-tunnel-syndrome/'],
  hip: ['NHS · Hip pain in adults', N + 'symptoms/hip-pain/'],
  ham: ['NHS · Hamstring injury', N + 'conditions/hamstring-injury/'],
  strain: ['NHS · Sprains and strains', N + 'conditions/sprains-and-strains/'],
  knee: ['NHS · Knee pain', N + 'symptoms/knee-pain/'],
  cramp: ['NHS · Leg cramps', N + 'conditions/leg-cramps/'],
  shin: ['NHS · Shin splints', N + 'conditions/shin-splints/'],
  heel: ['NHS · Plantar fasciitis', N + 'conditions/plantar-fasciitis/'],
  ankle: ['NHS · Ankle pain', N + 'symptoms/foot-pain/ankle-pain/'],

  // Physiotherapy exercise libraries (Chartered Society of Physiotherapy)
  cback: ['CSP · Video exercises for back pain', C + 'back-pain/video-exercises-back-pain'],
  cneck: ['CSP · Video exercises for neck pain', C + 'neck-pain/video-exercises-neck-pain'],
  cshoulder: ['CSP · Video exercises for shoulder pain', C + 'shoulder-pain/video-exercises-shoulder-pain'],
  celbow: ['CSP · Video exercises for elbow pain', C + 'elbow-pain/video-exercises-elbow-pain'],
  cknee: ['CSP · Video exercises for knee pain', C + 'knee-pain/video-exercises-knee-pain'],
  cfoot: ['CSP · Video exercises for foot pain', C + 'foot-pain/video-exercises-foot-pain'],
}

export const CREDITS = [
  { label: 'Everkinetic — exercise illustrations', href: 'https://github.com/everkinetic/data', note: 'CC BY-SA 4.0' },
  { label: 'Chartered Society of Physiotherapy', href: 'https://www.csp.org.uk/', note: 'Physio exercise libraries' },
  { label: 'National Health Service (UK)', href: 'https://www.nhs.uk/', note: 'Clinical reference' },
]

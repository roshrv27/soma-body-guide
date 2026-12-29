import { EXERCISES, EQUIPMENT } from '../data/exercises.js'
import { MUSCLES, MUSCLE_BY_ID } from '../data/muscles.js'
import { ORGANS, ORGAN_BY_ID } from '../data/organs.js'
import { PAINS, PAIN_BY_ID } from '../data/pains.js'

export { EXERCISES, EQUIPMENT, MUSCLES, MUSCLE_BY_ID, ORGANS, ORGAN_BY_ID, PAINS, PAIN_BY_ID }

export const EXERCISE_BY_ID = Object.fromEntries(EXERCISES.map((e) => [e.id, e]))

export const KIND = {
  muscle: { label: 'Muscle', plural: 'Muscles', to: '/muscles', href: (id) => `/muscle/${id}` },
  organ: { label: 'Organ', plural: 'Organs', to: '/organs', href: (id) => `/organ/${id}` },
  pain: { label: 'Pain guide', plural: 'Pain guides', to: '/pains', href: (id) => `/pain/${id}` },
  exercise: { label: 'Exercise', plural: 'Exercises', to: '/exercises', href: (id) => `/exercise/${id}` },
}

export const MUSCLE_GROUPS = {
  'Upper body': ['neck', 'traps', 'shoulders', 'chest', 'biceps', 'triceps', 'forearms', 'lats'],
  Core: ['abs', 'obliques', 'lowback'],
  'Lower body': ['glutes', 'hipflex', 'quads', 'hams', 'adductors', 'calves', 'shins'],
}

export const ORGAN_GROUPS = {
  'Brain & senses': ['brain', 'eyes', 'teeth', 'tonsils'],
  'Heart & lungs': ['heart', 'arteries', 'lungs', 'diaphragm'],
  Digestion: ['gullet', 'stomach', 'liver', 'gallbladder', 'pancreas', 'spleen', 'smallbowel', 'largebowel', 'appendix'],
  'Kidneys & hormones': ['thyroid', 'kidneys', 'adrenals', 'bladder'],
  'Bones & nerves': ['nerves', 'bones'],
}

export const PAIN_GROUPS = {
  'Upper body': ['head', 'jaw', 'neck', 'shoulder', 'chest', 'upback', 'elbow', 'wrist'],
  'Core & back': ['back', 'belly'],
  'Lower body': ['hip', 'thigh', 'knee', 'calf', 'foot'],
}

export const groupOf = (groups, id) => Object.keys(groups).find((g) => groups[g].includes(id)) || ''

export const exercisesForMuscle = (muscleId) => EXERCISES.filter((e) => e.muscles.includes(muscleId))

export const muscleNamesFor = (exercise) =>
  exercise.muscles.map((id) => MUSCLE_BY_ID[id]?.name).filter(Boolean)

export const relatedExercisesFor = (exercise, limit = 4) => {
  const primaries = new Set(exercise.muscles)
  return EXERCISES.filter((e) => e.id !== exercise.id)
    .map((e) => ({
      e,
      score: e.muscles.filter((m) => primaries.has(m)).length * 3 + (e.equip === exercise.equip ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.e.id.localeCompare(b.e.id))
    .slice(0, limit)
    .map((x) => x.e)
}

export const STARTER_WEEK = [
  {
    id: 'home',
    day: 'Day 1',
    title: 'Foundation · Home',
    focus: 'Squat, push, hinge, brace',
    minutes: 25,
    note: 'No kit beyond a band, a wall and a patch of floor. Move slowly and own every rep.',
    ids: ['155', '077', '109', '020', '113', '105'],
  },
  {
    id: 'db',
    day: 'Day 2',
    title: 'Strength · Dumbbells',
    focus: 'Legs, press, hinge, arms',
    minutes: 35,
    note: 'One pair of moderate dumbbells is enough. Rest 60–90 seconds between sets.',
    ids: ['130', '055', '107', '115', '032', '224', '204'],
  },
  {
    id: 'gym',
    day: 'Day 3',
    title: 'Full body · Gym',
    focus: 'Barbell basics and cables',
    minutes: 45,
    note: 'Start lighter than you think. Add a little load only when every rep looks the same.',
    ids: ['122', '042', '098', '118', '206', '211', '286'],
  },
]

// ── Search index ─────────────────────────────────────────────────────────
const searchIndex = [
  ...MUSCLES.map((m) => ({
    type: 'muscle',
    id: m.id,
    title: m.name,
    sub: m.latin,
    to: `/muscle/${m.id}`,
    text: [m.tagline, m.region, m.what, m.why, m.trainerNote, ...m.mistakes.flat()].join(' '),
  })),
  ...ORGANS.map((o) => ({
    type: 'organ',
    id: o.id,
    title: o.name,
    sub: o.system,
    to: `/organ/${o.id}`,
    text: [
      o.tagline,
      o.func,
      o.fact,
      o.today,
      ...o.harms.flat(),
      ...o.protect.flat(),
      o.red.emergency,
    ].join(' '),
  })),
  ...PAINS.map((p) => ({
    type: 'pain',
    id: p.id,
    title: p.short,
    sub: p.name,
    to: `/pain/${p.id}`,
    text: [
      p.tagline,
      p.likely,
      ...p.causes,
      ...p.today.flat(),
      ...p.moves.flat(),
      ...p.prevention.flat(),
      p.red.emergency,
      p.red.urgent,
    ].join(' '),
  })),
  ...EXERCISES.map((e) => ({
    type: 'exercise',
    id: e.id,
    title: e.name,
    sub: `${EQUIPMENT[e.equip].label} · ${e.kit}`,
    to: `/exercise/${e.id}`,
    text: [
      e.desc,
      ...muscleNamesFor(e),
      e.steps.join(' '),
      e.mistake.title,
      e.mistake.detail,
      e.mistake.fix,
      e.rx,
    ].join(' '),
  })),
].map((item) => ({ ...item, hay: `${item.title} ${item.sub} ${item.text}`.toLowerCase() }))

export function searchAll(rawQuery, limit = 22) {
  const q = rawQuery.trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/).filter(Boolean)
  const results = []
  for (const item of searchIndex) {
    if (!terms.every((t) => item.hay.includes(t))) continue
    const title = item.title.toLowerCase()
    let score = 0
    if (title === q) score += 200
    if (title.startsWith(q)) score += 100
    if (title.split(/[\s—–-]+/).some((w) => w.startsWith(terms[0]))) score += 50
    if (title.includes(q)) score += 40
    if (item.sub.toLowerCase().includes(q)) score += 20
    score += item.text.toLowerCase().split(q).length - 1
    score += item.type === 'exercise' ? 4 : 8
    results.push({ ...item, score })
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit)
}

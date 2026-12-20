import { create } from 'zustand'

// `chapter` is written every frame by the ScrollDirector (0 → 5 down the page).
export const scroll = { progress: 0, chapter: 0 }

const NOTES_KEY = 'chahmeds-dua-board-v1'
export const SAMPLE_NOTES = [
  { id: 's1', name: 'A neighbour', text: 'Ya Allah, grant shifa to everyone who is unwell in our community.', ameen: 12, sample: true },
  { id: 's2', name: 'Sara', text: 'Make this café a place of barakah, kindness and good company.', ameen: 8, sample: true },
  { id: 's3', name: 'Student', text: 'Please make my exams easy and my efforts beneficial. Ameen!', ameen: 5, sample: true },
]
function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* storage may be blocked */ }
  return SAMPLE_NOTES
}
function saveNotes(notes) {
  try { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)) } catch { /* ignore */ }
}

export const useCafe = create((set, get) => ({
  ready: false,
  reducedMotion: false,
  isMobile: false,
  cookieId: 'classic',
  packing: 0, // increments every time a new packaging animation starts
  coffeeId: 'latte',
  bag: [],
  notes: loadNotes(),
  setReady: (ready) => set({ ready }),
  setEnv: (env) => set(env),
  chooseCookie: (cookieId) => set((s) => ({ cookieId, packing: s.packing + 1 })),
  chooseCoffee: (coffeeId) => set({ coffeeId }),
  addToBag: (item) => set((s) => ({ bag: [...s.bag, { ...item, key: Date.now() + Math.random() }] })),
  clearBag: () => set({ bag: [] }),
  addNote: (name, text) => {
    const notes = [{ id: String(Date.now()), name: name.trim() || 'A visitor', text: text.trim(), ameen: 0, mine: true }, ...get().notes].slice(0, 24)
    saveNotes(notes); set({ notes })
  },
  sayAmeen: (id) => {
    const notes = get().notes.map((n) => (n.id === id ? { ...n, ameen: n.ameen + 1, said: true } : n))
    saveNotes(notes); set({ notes })
  },
}))

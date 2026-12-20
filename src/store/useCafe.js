import { create } from 'zustand'

// Shared state between the HTML interface and the 3D scene.
// `progress` is written every frame by ScrollTrigger (0 → 1 for the page).
export const scroll = { progress: 0, chapter: 0 }

export const useCafe = create((set) => ({
  ready: false,
  reducedMotion: false,
  isMobile: false,
  cookieId: 'classic',
  packing: 0, // increments every time a new packaging animation starts
  coffeeId: 'latte',
  bag: [], // simple "order" list for the demo
  setReady: (ready) => set({ ready }),
  setEnv: (env) => set(env),
  chooseCookie: (cookieId) => set((s) => ({ cookieId, packing: s.packing + 1 })),
  chooseCoffee: (coffeeId) => set({ coffeeId }),
  addToBag: (item) => set((s) => ({ bag: [...s.bag, { ...item, key: Date.now() + Math.random() }] })),
  clearBag: () => set({ bag: [] }),
}))

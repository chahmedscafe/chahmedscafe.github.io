// Layers are drawn bottom → top inside the glass/cup (fractions of height).
export const COFFEES = [
  {
    id: 'espresso', name: 'Espresso', cup: 'demitasse', volume: '30 ml',
    description: 'A concentrated double shot with a thick hazelnut crema. Notes of dark chocolate and dates.',
    layers: [{ c: '#2a160c', h: 0.8 }, { c: '#b8763d', h: 0.2 }], art: null, temp: 'hot',
    stats: { strength: 5, milk: 0, sweet: 1 },
  },
  {
    id: 'americano', name: 'Americano', cup: 'mug', volume: '300 ml',
    description: 'Espresso stretched with hot water — clean, long and smooth, with a light golden crema.',
    layers: [{ c: '#3a1f10', h: 0.88 }, { c: '#9a5f2e', h: 0.12 }], art: null, temp: 'hot',
    stats: { strength: 4, milk: 0, sweet: 1 },
  },
  {
    id: 'cappuccino', name: 'Cappuccino', cup: 'cup', volume: '180 ml',
    description: 'Equal parts espresso, steamed milk and velvety foam, dusted with cocoa.',
    layers: [{ c: '#4a2a17', h: 0.35 }, { c: '#c79a6c', h: 0.25 }, { c: '#f4e8d6', h: 0.4 }], art: 'heart', temp: 'hot',
    stats: { strength: 3, milk: 3, sweet: 2 },
  },
  {
    id: 'latte', name: 'Café Latte', cup: 'glass', volume: '300 ml',
    description: 'A silky double shot under plenty of steamed milk and a fine rosetta of microfoam.',
    layers: [{ c: '#5a321b', h: 0.25 }, { c: '#d6b48c', h: 0.55 }, { c: '#f6ecdd', h: 0.2 }], art: 'rosetta', temp: 'hot',
    stats: { strength: 2, milk: 5, sweet: 2 },
  },
  {
    id: 'flatwhite', name: 'Flat White', cup: 'cup', volume: '160 ml',
    description: 'Ristretto shots with thin, glossy microfoam. Stronger than a latte, smoother than a cappuccino.',
    layers: [{ c: '#4a2715', h: 0.45 }, { c: '#c89566', h: 0.4 }, { c: '#efdcc2', h: 0.15 }], art: 'tulip', temp: 'hot',
    stats: { strength: 4, milk: 3, sweet: 2 },
  },
  {
    id: 'mocha', name: 'Mocha', cup: 'glass', volume: '300 ml',
    description: 'Espresso, single-origin dark chocolate ganache and steamed milk, crowned with cocoa.',
    layers: [{ c: '#2b170c', h: 0.2 }, { c: '#5b3420', h: 0.3 }, { c: '#a26e48', h: 0.3 }, { c: '#efdcc5', h: 0.2 }], art: 'heart', temp: 'hot',
    stats: { strength: 3, milk: 4, sweet: 4 },
  },
  {
    id: 'iced', name: 'Iced Latte', cup: 'tall', volume: '400 ml',
    description: 'Cold milk over ice with a double shot poured on top — slow-motion marbling in a glass.',
    layers: [{ c: '#f2e6d4', h: 0.45 }, { c: '#b88456', h: 0.25 }, { c: '#4b2914', h: 0.3 }], art: null, temp: 'iced',
    stats: { strength: 3, milk: 4, sweet: 2 },
  },
  {
    id: 'macchiato', name: 'Caramel Macchiato', cup: 'tall', volume: '350 ml',
    description: 'Vanilla milk, an espresso "mark" and a lattice of buttery caramel drizzle.',
    layers: [{ c: '#e9d6b8', h: 0.45 }, { c: '#c48c55', h: 0.2 }, { c: '#7a4520', h: 0.15 }, { c: '#f8efe2', h: 0.2 }], art: 'caramel', temp: 'hot',
    stats: { strength: 2, milk: 4, sweet: 5 },
  },
]

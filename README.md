# ChAhmed's Cafe — Interactive 3D Website

A cinematic, scroll-driven brand experience for **ChAhmed's Cafe**: artisan cookies and specialty coffee.
Visitors scroll through one continuous 3D café, from an extreme close-up of fresh cookies, to the bakers
at work, to the coffee bar, and finally the brand and a du'a.

Built with **React + Vite**, **Three.js / React Three Fiber**, **GSAP ScrollTrigger** and **Framer Motion**.
All 3D models, textures and cookie/coffee visuals are generated in code, so there are no heavy downloads.

## The story

| Chapter | What happens |
| --- | --- |
| I. Cookies | Extreme close-up of warm chocolate-chip cookies with crumbs and steam. The camera slowly pulls back as you scroll. |
| II. Our bakers | The full bakery: a baker whisking dough, the owner presenting a tray. On the left, an 8-cookie carousel. Picking one plays the packaging animation: cookie into a kraft bag, cellophane wrap, fold, brown logo sticker. |
| III. Coffee bar | The camera glides into the coffee bar: a barista pouring milk, another at the espresso machine, live extraction and steam. Choose from 8 drinks, and the featured drink (and the cup on the 3D counter) updates. |
| IV. Barakah | The logo and the du'a in Arabic with its English translation. |

Everything is functional: the carousel, packaging, coffee menu, "Add to order", the order drawer (demo checkout)
and chapter navigation.

## Run it locally

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

To preview the production build:

```bash
npm run build
npm run preview
```

## Publish on GitHub Pages

### Option A: automatic (recommended)

1. Create a new repository on GitHub (for example `chahmeds-cafe`) and push this folder to its `main` branch:
   ```bash
   git init
   git add .
   git commit -m "ChAhmed's Cafe website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/chahmeds-cafe.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`.
   Your site will be live at `https://<your-username>.github.io/chahmeds-cafe/`.

> GitHub Pages is free for public repositories. Private repositories need a paid GitHub plan for Pages.

### Option B: one command

```bash
npm run deploy
```

This builds the site and pushes `dist/` to a `gh-pages` branch. Then set **Settings → Pages → Source**
to "Deploy from a branch" → `gh-pages`.

The Vite config uses `base: './'`, so the site works under any repository name without changes.

## Customising

| What | Where |
| --- | --- |
| **Your real logo** | Put the file in `public/brand/` (e.g. `public/brand/logo.png`) and set `LOGO_SRC = './brand/logo.png'` in `src/data/brand.js`. Every logo on the site (nav, hero, sticker, wall sign, finale) switches over. |
| Cookie names, descriptions, colours, prices | `src/data/cookies.js` |
| Coffee menu, descriptions, layers, prices | `src/data/coffees.js` (prices in `src/components/sections/CoffeeBar.jsx`) |
| Brand colours and fonts | CSS variables at the top of `src/styles/global.css` |
| Camera path through the café | `KEYS` in `src/components/three/CameraRig.jsx` |
| Characters (clothes, hijab, beard, glasses) | Props on `<Person>` in `Bakery.jsx` and `CoffeeBar.jsx` |

## Project structure

```
src/
  App.jsx                    page composition
  main.jsx                   entry, fonts
  store/useCafe.js           shared state (selection, order, scroll)
  data/                      brand, cookies, coffees
  components/
    ScrollDirector.jsx       GSAP ScrollTrigger → camera chapter + parallax
    sections/                Hero, Bakers, CoffeeBar, Finale (HTML overlays)
    ui/                      Logo, CookieArt, CoffeeArt, PackagingStage, Carousel, Nav, Loader
    three/                   Scene, CameraRig, Room, Bakery, CoffeeBar, Person, Cookie3D, Steam, textures
```

## Performance and accessibility

- Procedural textures and instanced meshes keep the download small (about 400 KB gzipped JS).
- Lower pixel ratio, no shadows and fewer lights/particles on phones; adaptive resolution under load.
- `prefers-reduced-motion` is respected: idle animations stop, the camera snaps instead of gliding,
  and the packaging animation jumps straight to the sealed bag.
- Keyboard-accessible controls with visible focus, `Esc` closes the order drawer.

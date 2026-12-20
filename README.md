# ChAhmed's Cafe — Interactive 3D Website

A scroll-driven, hand-drawn brand experience for **ChAhmed's Cafe**, a family bakery.
Visitors scroll through one continuous illustrated 2D café: our logo and the two of us with a cookie,
the bakery, the coffee bar, our brand and du'a, and finally our prayer room and community du'a board.
The look is rustic and homemade: paper textures, stitched dashed borders, flat colours, no plastic shine.

Built with **React + Vite**, **GSAP ScrollTrigger** and **Framer Motion**. The characters and café are
SVG illustrations animated with CSS. Only the cookies in the selection carousel are real 3D (**Three.js**),
with a matte, home-baked finish.

## The story

| Chapter | What happens |
| --- | --- |
| I. Welcome | Our logo, the two of us holding a cookie and waving, and a big close-up cookie. Scrolling shrinks it away into the café. |
| II. Our bakers | The bakery: her whisking dough, him holding a tray of cookies (the tray shows the cookie you picked). On the left, a carousel of 8 cookies in 3D. Picking one plays the packaging animation: cookie into a kraft bag, cellophane wrap, fold, logo sticker. |
| III. Coffee bar | The camera pans to the coffee bar: her pouring milk, him at the espresso machine. Choose from 8 drinks; the featured drink and the cup on the bar update. |
| IV. Barakah | The logo and the du'a in Arabic with its English translation. |
| V. Prayer room | Our small prayer room and the community du'a board. Visitors can write a du'a, pin it to the board (it appears on the board in the scene) and say ameen. For the demo, notes are saved in the visitor's own browser; a real shared board needs a small backend. |

Everything is functional: the carousel, packaging, coffee menu, "Add to order", the order drawer (demo checkout)
and chapter navigation.

## Open the demo without installing anything

`ChAhmeds-Cafe-demo.html` is the whole site in one file. Double-click it to open it in your browser
(Chrome, Edge, Safari or Firefox); it works offline. To rebuild that file after changes: `npm run build:single`
(output: `dist-single/index.html`).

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
| **Logo** | `public/brand/logo.webp` (and the smaller `logo-256.webp`), set in `src/data/brand.js`. Replace the files to update every logo on the site (nav, hero, bag sticker, wall frame, finale). |
| Cookie names, descriptions, colours, prices | `src/data/cookies.js` |
| Coffee menu, descriptions, layers, prices | `src/data/coffees.js` (prices in `src/components/sections/CoffeeBar.jsx`) |
| Brand colours and fonts | CSS variables at the top of `src/styles/global.css` |
| Camera path through the café | `DESKTOP` / `MOBILE` keyframes in `src/components/world/camera.js` |
| The two characters | `src/components/world/Characters.jsx` (poses and animations in `global.css`) |
| Café scenery | `src/components/world/World.jsx` and `Props.jsx` |
| Sample du'a notes | `SAMPLE_NOTES` in `src/store/useCafe.js` |

## Project structure

```
src/
  App.jsx                    page composition
  main.jsx                   entry, fonts
  store/useCafe.js           shared state (selection, order, scroll)
  data/                      brand, cookies, coffees
  components/
    ScrollDirector.jsx       GSAP ScrollTrigger → camera chapter + parallax
    world/                   the illustrated 2D café, characters, props, camera path
    sections/                Hero, Bakers, CoffeeBar, Finale, Community (HTML overlays)
    ui/                      Logo, CookieArt, CoffeeArt, Cookie3DThumb, PackagingStage, Carousel, Nav, Loader
    three/                   cookieRenderer (one WebGL renderer for all 3D cookies), procedural textures
```

## Performance and accessibility

- The café is vector art (no image downloads apart from the logo); one small WebGL renderer draws all
  3D cookies and copies them into each card, and only while the cards are on screen.
- Separate camera framing for phones, with panels laid out for portrait screens.
- `prefers-reduced-motion` is respected: character and scenery animations stop, the camera snaps
  instead of gliding, and the packaging animation jumps straight to the sealed bag.
- Keyboard-accessible controls with visible focus, `Esc` closes the order drawer.

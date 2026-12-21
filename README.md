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
| V. Prayer room | Our small prayer room and the community du'a board. Visitors can write a du'a, pin it to the board (it appears on the board in the scene) and say ameen. Notes are saved in the visitor's own browser for now; a shared board for everyone needs a small backend. |

Everything is functional: the carousel, packaging, coffee menu, "Add to order", the order drawer (an order list to show at the counter)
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

The live site is at **https://chahmedscafe.github.io/**.

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`
to the `gh-pages` branch. GitHub Pages serves that branch (Settings → Pages → Deploy from a branch → `gh-pages`).

You can also publish by hand with `npm run deploy`, which does the same thing from your computer.

> GitHub Pages is free for public repositories. Private repositories need a paid GitHub plan for Pages.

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

## The storybook version (`/storybook/`)

A second, separate version of the site lives in `storybook/` and is published at
**https://chahmedscafe.github.io/storybook/**. It opens as a closed recipe book, then a tiled
doorway, then an illustrated café room where every object opens a page of the recipe book:
cookies, chai, banana bread and cupcakes, the full recipe library (search + spice shelf),
the "vote for the next bake" noticeboard, the letterbox newsletter form and the members-only
du'a corner.

- Run it locally: `npm run dev:storybook`
- Recipes: `storybook/src/data/recipes.js`
- Newsletter: set `LETTERBOX_ENDPOINT` in `storybook/src/components/sections/Letter.jsx` to a
  form service URL (for example Formspree or Buttondown). Until then nothing is sent.
- Du'a corner: the member key is checked against `KEY_HASH` (a SHA-256 hash) in
  `storybook/src/components/sections/Dua.jsx`. This is a friendly gate in the browser, not real
  security; real member accounts need a sign-in service such as Supabase or Firebase.
- Votes, pinned ideas and du'as are saved in each visitor's own browser until a shared
  backend is added.

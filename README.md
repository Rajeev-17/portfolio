<div align="center">

<img src=".github/assets/hero.svg" alt="Hi! I'm Rajeev Singh. MERN Stack Developer and AI Builder." width="100%">

<br><br>

**My portfolio. The photos melt, the skills are a pile of 3D books, and the projects act themselves out.**

React 19 · TypeScript · Vite · Tailwind CSS 4 · GSAP · Three.js · raw WebGL

[The good stuff](#the-good-stuff) · [Run it](#run-it) · [Make it yours](#make-it-yours) · [Deploy](#deploy)

</div>

## The good stuff

### Photos that melt at the edges

<img src=".github/assets/carousel.webp" alt="A photo strip sliding sideways. The centre photo is in colour, and both ends smear into a liquid, rainbow-edged blur." width="100%">

An endless strip you can drag, flick, swipe or steer with the arrow keys. There is no carousel library behind it, just WebGL and two small shader passes:

```mermaid
flowchart LR
  A[Photos] --> B["Pass 1: cards<br/>rounded corners, grey to colour"]
  B --> C[(Off-screen strip)]
  C --> D["Pass 2: liquid lens<br/>stretch, ripple, split RGB, blur"]
  D --> E[Screen]
```

Red, green and blue each bend by a different amount, which is where the rainbow fringes come from. The code is in [`liquidCarousel.ts`](src/animations/liquidCarousel.ts) and [`shaders.ts`](src/animations/shaders.ts).

### A résumé you can knock over

<img src=".github/assets/books.webp" alt="A tall stack of 3D books named after skills such as React.js and Node.js, tilting as the page scrolls." width="250" align="right">

All 28 skills are books in a Three.js stack on the **Uses** page.

- **Scroll** and the pile leans with your speed, then settles.
- **Hover** a spine and the book slides out to show its cover.
- **Click** it to open the docs for that skill.

No image files are involved. Every spine, cover and page edge is painted onto a canvas at runtime, and each book's size comes from a hash of its title, so the pile looks the same on every visit.

Three.js loads only when you open that page, and rendering stops when nothing is moving.

The code is in [`bookStack.ts`](src/animations/bookStack.ts).

<br clear="right">

### Projects that explain themselves

<img src=".github/assets/prototypes.webp" alt="Four short animations: a request routed between AI models, four app components locking together, a prompt becoming a web page, and plain language becoming a terminal command." width="100%">

Four SVG scenes, animated with GSAP, one for each thing I'm building:

| Project | The idea |
| --- | --- |
| **Codemon** | One API and interface for local and free hosted LLMs |
| **Tosa** | A component library for the full stack: frontend, backend, AI and security |
| **Versatile** | Describe a site in a prompt, get the complete website |
| **Term** | A Linux-style terminal for Windows with an AI agent inside |

The code is in [`scenes.tsx`](src/animations/scenes.tsx).

### Light, dark, and considerate

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/home-dark.webp">
  <img src=".github/assets/home-light.webp" alt="The home page, with an introduction on the left and a work history card on the right." width="100%">
</picture>

- The theme follows your system and is set before first paint, so there is no flash. This screenshot follows your GitHub theme too.
- With reduced motion turned on, the carousel becomes a plain photo row and the greeting stops typing.
- If WebGL is missing, the photos still show. The 3D books have a real list of links behind them for keyboards and screen readers.

## Run it

```bash
git clone https://github.com/Rajeev-17/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Type-checks, then writes `dist/` |
| `npm run preview` | Serves the production build |
| `npm run typecheck` | Type-checks only |

## Make it yours

All the text lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts). Search it for `PLACEHOLDER` to find what still needs your input.

| To change | Edit |
| --- | --- |
| Your photo | `public/images/avatar.jpg` and `portrait.jpg` (square) |
| The melting photos | `public/images/photo-1.jpg` to `photo-5.jpg` (about 900x1000) |
| Project images | `public/images/<project>.jpg` (16:9) |
| Résumé | `public/Rajeev-Singh-Resume.pdf` |
| Link preview | `public/og.jpg`, and its URL in `index.html` |

<details>
<summary><b>Handy behaviours to know about</b></summary>

<br>

- A social link appears once its `url` is filled in.
- A project's `github` and `live` buttons follow the same rule. Without a repository, the GitHub button opens your profile.
- Give a prototype a `youtubeId` to replace its animation with a real recording.
- Remove a project's `body` to show "Case study coming soon" instead of a link.
- Add an entry to `library` and a new book joins the stack.

</details>

<details>
<summary><b>Where everything is</b></summary>

<br>

```text
src/
├── animations/   WebGL carousel, 3D book stack, prototype scenes
├── sections/     large blocks used by one page
├── components/   shared pieces: header, cards, lightbox
├── pages/        one file per route
├── hooks/        header scroll, theme, page titles
├── data/         every word on the site
└── styles/       Tailwind theme and entrance animations
```

</details>

## Deploy

Build with `npm run build` and publish `dist/`. The site uses client-side routes, so the host must serve `index.html` for every path. That is already set up for Vercel ([`vercel.json`](vercel.json)) and Netlify ([`public/_redirects`](public/_redirects)).

<div align="center">

<br>

**Hi! · Hola! · Bonjour! · 你好! · こんにちは! · नमस्ते!**

[GitHub](https://github.com/Rajeev-17) · [LinkedIn](https://www.linkedin.com/in/rajeev17)

</div>

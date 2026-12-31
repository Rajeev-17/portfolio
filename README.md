# Rajeev Singh - Portfolio

React, Vite, TypeScript, Tailwind CSS, GSAP and Three.js.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then writes dist/
npm run preview   # serves the production build
```

## Editing content

Everything personal is in `src/data/portfolio.ts`. Search it for `PLACEHOLDER` to find what still needs your input.

| To change | Edit |
| --- | --- |
| Your photo | `public/images/avatar.jpg`, `public/images/portrait.jpg` (square) |
| Home photo strip | `public/images/photo-1.jpg` to `photo-5.jpg` (about 900x1000) |
| Project images | `public/images/<project>.jpg` (16:9) |
| Resume | `public/Rajeev-Singh-Resume.pdf` |
| Link preview image | `public/og.jpg`, and its URL in `index.html` |

- A social link appears once its `url` is filled in.
- A project's `github` and `live` buttons follow the same rule; without a repository, the GitHub button opens your profile.
- Give a prototype a `youtubeId` to replace its animation with a real recording.
- Remove a project's `body` to show "Case study coming soon" instead of a link.

## Structure

- `src/animations` - WebGL photo carousel, 3D book stack, prototype scenes
- `src/sections` - large blocks used by one page
- `src/components` - shared pieces (header, cards, lightbox)
- `src/pages` - one file per route
- `src/hooks` - header scroll, theme, page titles

## Deploying

The site uses client-side routes, so the host must serve `index.html` for every path. This is already set up for Vercel (`vercel.json`) and Netlify (`public/_redirects`).

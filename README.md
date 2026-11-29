# Rajeev Singh — Portfolio

A responsive personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide, React Hook Form, and Zod. Edit `data/portfolio.ts` to update the typed profile, skills, projects, milestones, and contact details.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Run `npm run build` to create a production build and `npm start` to serve it locally.

## Contact form

The form validates its fields in the browser with React Hook Form and Zod. To deliver submissions through Formspree, create a Formspree form and add its endpoint to `.env.local`:

```env
NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

If no Formspree endpoint is configured, the form opens the visitor's email app with the message prefilled. Set `NEXT_PUBLIC_SITE_URL` to the canonical production URL for correct metadata, sitemap, and robots output.

## Resume and portfolio content

Replace `public/resume.pdf` to update the downloadable résumé. Edit `data/portfolio.ts` to change the biography, email, phone, social links, skills, projects, education, and experience highlights. Add `liveUrl` and `repositoryUrl` to a project when its links are ready.

## Deploy to Vercel

Import the repository into Vercel using the Next.js preset, set the environment variables above in the project settings, and deploy. The sitemap and robots files are generated from `app/sitemap.ts` and `app/robots.ts`.

## Project structure

```text
app/
  page.tsx                 Home route
  layout.tsx               Root layout and SEO metadata
  globals.css              Shared styles and responsive breakpoints
  minecraft-hero.css       Hero illustration and visual system
  sitemap.ts               Sitemap route
  robots.ts                Robots route
components/
  portfolio-site.tsx       Interactive page sections and contact form
  sections/
    hero.tsx               Hero copy, CTAs, and avatar illustration
    project-artwork.tsx    CSS project previews
    landscape-art.tsx      Decorative landscape illustration
    section-heading.tsx    Shared section heading
data/
  portfolio.ts             Typed resume and portfolio content
lib/
  utils.ts                 Shared utilities
public/
  resume.pdf               Downloadable resume
```

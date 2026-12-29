# Priyanka Panda — Portfolio

Personal portfolio for **Priyanka Panda**, Backend Engineer (Node.js · TypeScript · APIs).

Built with **Next.js 16** (App Router) · React 19 · Tailwind CSS v4 · Framer Motion.
Design direction: *"the backend, made visible"* — a petrol-ink / warm-paper theme with a
jade-teal + amber duotone, API-endpoint section labels, frosted-glass cards, and an
animated backend-engineering backdrop. Light/dark mode with reduced-motion respected.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All copy lives in one place — **`src/lib/data.ts`** (profile, socials, experience,
projects, skills, education). Edit there; the components read from it.

- Resume PDF: `public/Priyanka_Panda_Resume.pdf` (linked from the nav + hero).
- Theme tokens & palette: `src/app/globals.css`.
- Fonts: Bricolage Grotesque (display) · Hanken Grotesk (body) · JetBrains Mono — in `src/app/layout.tsx`.

## Deploy on Vercel

Push to a GitHub repo and import it at [vercel.com/new](https://vercel.com/new) — it
auto-detects Next.js, no config needed. Or from the project folder:

```bash
npm i -g vercel
vercel          # first deploy
vercel --prod   # promote to production
```

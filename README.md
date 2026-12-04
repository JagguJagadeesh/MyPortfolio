# MyPortfolio Blueprint

## System Overview
Personal portfolio website for **Chakali Jagadeesh**, Backend-Focused Software Engineer. A single-page React application built with **Vite, React 19, Tailwind CSS v4 and Framer Motion**, with sections for Home, About, Experience, Projects, Skills and Contact — plus a resume download and an optional EmailJS contact form.

Dark theme first with a fully implemented light theme. Reusable presentational components under `src/components/` and all content under `src/data/`.

## Directory layout
- `src/data/` — Content modules: profile, skills, projects, experience.
- `src/components/` — Presentational components grouped by feature: `about/`, `contact/`, `experience/`, `home/`, `layout/`, `projects/`, `skills/`, `ui/`.
- `src/App.jsx` — Composition root with lazy-loaded sections.
- `src/index.css` — Tailwind v4 `@theme inline` tokens and base styles.
- `public/` — Favicon, OG image, resume PDF.

## Global invariants
- Theme state (light/dark) is persisted in `localStorage` under key `"theme"` and reflected via the `dark` class on `<html>` (`src/App.jsx`).
- Resume download remains at `public/JAGADEESH_CHAKALI_RESUME.pdf`.
- Contact form targets EmailJS; requires `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` env vars (see `.env.example`).

## Verification
- `pnpm install`
- `pnpm dev` — dev server
- `pnpm build` — production build (no type errors expected)
- `pnpm lint` — ESLint

## Removed assets
The old project data (`src/data.js`) and ~7.6 MB of unused multi-MB PNGs were removed on this redesign. If any older asset is needed again, it remains in git history.

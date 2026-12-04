# MyPortfolio Blueprint

## System Overview
Personal portfolio website for Jagadeesh Chakali, a full-stack/MERN developer. A single-page React application built with Vite, Tailwind CSS, and Framer Motion, with sections for About, Skills, Projects, Achievements, and Contact, plus a resume download and EmailJS contact form.

## Subdirectories & System Boundaries
- `src`: [`./src/README.md`](./src/README.md) — Application entry point, App component, global styles, and project data catalog.

## Global Invariants
- Theme state (light/dark) is persisted in `localStorage` under key `"theme"` and reflected via the `dark` class on `<html>` (`src/App.jsx:28-46`).

## Global Side Effects
- `src/App.jsx`: attaches window scroll and document mousedown listeners; mutates `document.documentElement.classList`.
- `src/components/Contact.jsx`: submits the contact form to EmailJS over the network.
- `src/components/CvBtn.jsx`: opens and downloads the resume PDF (`public/JAGADEESH_CHAKALI_RESUME.pdf`).

## System Verification
- Run: `npm run build`

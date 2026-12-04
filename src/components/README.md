# Components

## Overview
UI component package for the Jagadeesh Chakali portfolio. Contains presentational and interactive React sections: hero card, achievements, projects grid, skills carousel, contact form, sidebar navigation, site footer, and CV download button.

## Interface
- `Achievements` (`Achivements.jsx:20`) — default export, renders the achievements section with motion-animated cards.
- `Contact` (`Contact.jsx:17`) — default export, contact form with zod validation and EmailJS submission.
- `CvBtn` (`CvBtn.jsx:5`) — default export, preview/download buttons for the resume PDF.
- `Footer` (`Footer.jsx:4`) — default export, site footer with social links and copyright.
- `HeroImageCard` (`Hero3DCard.jsx:65`) — default export, 3D-style hero profile card.
- `ModalContext` (`Hero3DCard.jsx:7`) — named export, React context for modal/resume state.
- `ProjectsSection` (`Projects.jsx:7`) — default export, project gallery with load-more pagination.
- `Sidebar` (`Sidebar.jsx:19`) — default export, desktop sidebar and mobile floating social menu.
- `SimpleSkills` (`SkillsCarousel.jsx:22`) — default export, tech stack grouped by category.

## Invariants
- Contact form fields must pass zod schema validation: `user_name` ≥ 2 chars, `user_email` valid email, `message` ≥ 15 chars (`Contact.jsx:11-15`).
- `ProjectsSection` shows 4 projects initially, then loads 6 more at a time (`Projects.jsx:8,14`).
- `HeroImageCard` reads `ModalContext.isResumeOpen` when provided and defaults to closed (`Hero3DCard.jsx:9`).

## Side Effects
- `Contact.jsx`: calls `emailjs.sendForm` (network), shows `react-toastify` toasts, reads `window.innerWidth`.
- `CvBtn.jsx`: calls `window.open` and creates/downloads a DOM anchor link to the resume PDF.
- `Footer.jsx`: reads `new Date().getFullYear()` for the copyright year.
- `Sidebar.jsx`: renders external social links with `target="_blank"`.

## Verification
- Run: `npm run build`

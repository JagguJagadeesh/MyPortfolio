# Portfolio Redesign — Design Document

Date: 2026-12-04
Status: Approved by user (visual direction: Editorial minimal; hero: framed avatar)

## 1. Intent and the Why

Rebuild the existing Vite portfolio for **Chakali Jagadeesh**, Backend-Focused Software
Engineer, so a recruiter or engineering manager understands within ~30 seconds: who he is,
what he works with, what real applications he has built, what backend experience he has,
how he approaches engineering problems, and how to contact him.

The existing site is visually strong but **factually wrong** against this brief:

| Current state | Problem |
|---|---|
| `src/data.js` describes FocusMate as an "IoT healthcare platform" tracking vitals | FocusMate is a **productivity application**. The description is fabricated. |
| Hero headline "MERN Stack Developer / Computer Engineering Student" | Wrong title, wrong status (graduated 2025). |
| No Experience section | Professional client work (Galacticos Media, Feb 2026–Present) is absent. |
| No skills categories, no engineering approach | Core differentiators missing. |
| Footer + sidebar link to `twitter.com` | Placeholder link that does not work. |
| Achievements as a standalone nav section | Removed per user decision. |
| `src/assets/aboutImg.png` (1.0 MB) and 6 other multi-MB PNGs | Heavy; several are unused by the new design. |
| EmailJS contact form with **no `.env` keys present** | Form always fails on submit with a generic error. |
| Fonts: Turret Road only | Distinctive display face, but poor body-text legibility at length. |

The redesign replaces the content model and the visual system while **keeping the existing
project setup intact** (Vite + React 19 + Tailwind CSS v4 + Framer Motion + lucide-react +
react-icons).

## 2. Goals / Non-Goals / Anti-Goals

### Goals
- Dark-theme-first editorial-minimal design, strong typography, hairline borders, one restrained accent.
- Six nav sections: Home, About, Experience, Projects, Skills, Contact.
- FocusMate visually dominant in Projects; four client projects with clear status labels.
- Content strictly limited to facts supplied in the brief — no invented metrics, testimonials,
  screenshots, or feature claims.
- Fully responsive (desktop / tablet / mobile), semantic HTML, working anchors and external links.
- SEO metadata: title, description, Open Graph, Twitter card, canonical, JSON-LD `Person`.
- Light theme implemented properly (not a half-finished inversion), user-toggleable, persisted.

### Non-Goals
- No backend, CMS, contact API server, or database.
- No analytics, cookie banner, or marketing tooling.
- No new design-system dependency; reuse Tailwind v4 `@theme` tokens.
- Not a rewrite of the build toolchain — Vite, pnpm, and Tailwind v4 stay as they are.

### Anti-Goals
- No fake testimonials, client reviews, statistics, or achievement counts.
- No fabricated project screenshots or claims of unimplemented features.
- No presenting in-development projects as shipped client products.
- No skill percentage bars or implied expert proficiency.
- No describing AI ChatMate as a trained model or autonomous agent.
- No excessive gradients, glows, floating elements, or gratuitous animation.

## 3. Constraints

- **Work within the existing Vite project.** Do not recreate it or swap frameworks.
- **Reuse installed dependencies.** Available: React 19, Tailwind CSS v4 (via
  `@tailwindcss/postcss`), framer-motion 14, lucide-react 1.87, react-icons 5, zod, react-hook-form,
  @emailjs/browser, @hookform/resolvers, react-toastify, react-simple-typewriter.
- **lucide-react 1.87 has no brand icons.** Verified at runtime: `Github`, `Linkedin`, `Twitter`
  are absent from the package's 7,499 exports. GitHub/LinkedIn marks come from `react-icons/fa6`
  (`FaGithub`, `FaLinkedin`). All other icons come from lucide-react.
- **Tailwind v4** uses CSS-first `@theme` config; there is no `tailwind.config.js`. Dark mode
  requires the existing `@custom-variant dark (&:where(.dark, .dark *));` line in `src/index.css`.
- Theme persistence contract already exists and must be preserved: `localStorage` key `"theme"`,
  `dark` class on `<html>`. This is documented as a global invariant in `README.md`.
- pnpm is the package manager (`pnpm-lock.yaml` present).
- `public/JAGADEESH_CHAKALI_RESUME.pdf` exists and the resume download is referenced by the
  existing drift report as an invariant — keep the resume link working.

## 4. Approaches Considered

### A. Incremental content edit on the existing design (rejected)
Keep the violet-gradient 3D hero, floating particles, glowing cards, typewriter, and light/dark
toggle; just swap the words. Lowest effort, but the brief explicitly asks to avoid excessive
gradients, glows, floating elements, and template-like design. The visual language fights the
"engineer who builds real applications" goal. Rejected.

### B. Full visual + content rebuild inside the existing Vite app (**chosen**)
Replace the visual system and content model; keep the project skeleton, dependency set, build
tooling, and theme-persistence contract. This is the only option that satisfies both the
content requirements and the design direction, and it still honours "do not unnecessarily
recreate the project."

### C. Multi-page / router-based site (rejected)
The brief's navigation is a single-page scroll with anchor links, and the existing app already
uses `React.lazy` + `Suspense` for route-level code splitting. Adding `react-router-dom` would
be an unnecessary dependency for a single-page portfolio. Rejected.

### D. Tailwind v4 `@theme` token system vs. plain utility classes (chosen: `@theme`)
Define a small token set (backgrounds, surfaces, borders, text tiers, one accent) in
`src/index.css` under `@theme`, then compose with utilities. Keeps light and dark themes
consistent across ~12 components and makes the palette editable in one place.

## 5. Design System

### Palette
Dark is the default theme. A single **teal/cyan accent** (`--color-accent`) differentiates the
site from the current violet-gradient look and reads as engineering-tooling rather than
consumer-app. Light theme is a genuine counterpart, not an inversion.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--color-canvas` | `#0b0f14` | `#fbfcfd` | Page background |
| `--color-surface` | `#111820` | `#ffffff` | Cards, panels |
| `--color-surface-2` | `#161f29` | `#f3f5f7` | Nested/inset panels |
| `--color-border` | `#1f2a36` | `#e3e7ec` | Hairlines |
| `--color-ink` | `#e8edf2` | `#0d1319` | Primary text |
| `--color-ink-muted` | `#93a1b0` | `#55616e` | Secondary text |
| `--color-ink-faint` | `#94a3b8` | `#5b6770` | Meta / timestamps |
| `--color-accent` | `#2dd4bf` | `#0f766e` | Accent, active nav, links |
| `--color-accent-soft` | `rgba(45,212,191,.12)` | `rgba(15,118,110,.10)` | Accent tint backgrounds |
| `--color-accent-contrast` | `#04211e` | `#ffffff` | Text on an accent-filled surface |

**Contrast (WCAG AA, verified by computing relative luminance and contrast ratio
against every surface each token is used on):**

| Pair | Dark | Light |
|---|---|---|
| Accent text on canvas | 10.32:1 | 5.33:1 |
| Accent-contrast text on accent fill | 9.09:1 | 5.47:1 |
| Ink-muted on canvas | 7.29:1 | 6.16:1 |
| Ink-faint on canvas | 7.50:1 | 5.65:1 |
| Ink on canvas | 16.32:1 | 18.18:1 |

The first draft of this palette used light accent `#0d9488` and light ink-faint
`#7b8794`, which failed AA (3.65:1 and 3.56:1) and was darkened to the values above.
Dark ink-faint was likewise lightened from `#5f6d7c` (3.63:1) to `#94a3b8`.

### Typography
- **Display / headings:** `Inter Tight` (Google Fonts) — tight, confident, editorial.
- **Body:** `Inter` — legible at length, neutral.
- **Mono / eyebrows:** `JetBrains Mono` — used for section labels, tech tags, and the
  `01 / 02 / 03` numbering that gives the editorial grid its structure.
- Loaded via a single `<link>` with `display=swap` and preconnect in `index.html`.
- Turret Road is dropped; it was the main legibility weakness of the current site.

### Layout
- Content column `max-w-6xl` (72rem), gutters `px-5 sm:px-8`.
- Section rhythm: `py-20 sm:py-28`, with a hairline top border (`border-t border-[--color-border]`)
  separating sections instead of alternating background fills.
- Section headers use a consistent pattern: mono eyebrow (`01 / ABOUT`), large heading, one
  supporting line, and a short muted paragraph where the content warrants it.

### Motion
Framer Motion, restrained:
- Section reveal: fade + 16px rise, `whileInView`, `viewport={{ once: true }}`, 0.5s, ease-out.
- Hover: 1–2px translate and border-colour change, 200ms. No scale above 1.02.
- Nav active state: accent underline, no motion.
- `prefers-reduced-motion` respected via Framer Motion's `useReducedMotion`.
- No particles, no 3D tilt, no floating blur blobs, no infinite loops except a single
  "Open to work" status dot pulse.

## 6. Component Architecture

```
src/
  data/
    profile.js        — identity, contact, socials, career objective
    experience.js     — roles, education, engineering-approach steps
    projects.js       — featured project + client projects with status
    skills.js         — skill categories
  components/
    layout/
      Navbar.jsx      — sticky nav, theme toggle, mobile drawer, active-section tracking
      Footer.jsx      — compact footer
      Section.jsx     — reusable section shell (eyebrow + title + subtitle)
    home/
      Hero.jsx
      StackStrip.jsx  — small technology preview under hero
    about/
      About.jsx
    experience/
      Experience.jsx
      RoleCard.jsx
      Approach.jsx    — 5-step engineering approach
      Education.jsx
    projects/
      Projects.jsx
      FeaturedProject.jsx
      ProjectCard.jsx
    skills/
      Skills.jsx
      SkillGroup.jsx
    contact/
      Contact.jsx
      ContactLinks.jsx
      ContactForm.jsx
    ui/
      Tag.jsx         — technology pill
      SectionHeading.jsx
      Reveal.jsx      — motion wrapper honouring reduced-motion
  App.jsx             — composition + lazy loading
  main.jsx            — unchanged
  index.css           — Tailwind v4 @theme tokens, base styles
```

`data/` is split out from the current monolithic `src/data.js`; the old file is removed.
All content lives in data modules so components stay presentational and reusable.

### Reusable primitives
- `Section` — wraps `<section id>` with consistent padding, border, and max-width.
- `SectionHeading` — eyebrow + title + optional description, used by every section.
- `Tag` — technology pill, one visual definition site.
- `Reveal` — single wrapper for scroll-triggered entrance animation, so the animation
  parameters are configured in one place rather than repeated across 12 files.

## 7. Section-by-Section Content Plan

### Navbar
Sticky, `backdrop-blur`, hairline bottom border. Left: monogram `CJ` + name. Centre/right:
About, Experience, Projects, Skills, Contact (desktop), plus a theme toggle. Mobile: hamburger
opening a full-width drawer. Active link tracked via `IntersectionObserver` and underlined in
accent. `scroll-margin-top` on sections to offset the sticky header.

### Home / Hero
Two-column on desktop, stacked on mobile.
- **Left:** mono eyebrow `BACKEND-FOCUSED SOFTWARE ENGINEER`; `h1` "Chakali Jagadeesh";
  a 2-line positioning statement; primary CTA `View Projects` (solid accent) and secondary
  `Contact Me` (outline); GitHub + LinkedIn icon links with visible labels; location meta.
- **Right:** the existing low-poly avatar (`src/assets/myimage.png`) in a bordered square
  frame with an `Open to work` status chip, plus a small mono caption
  `Kurnool, Andhra Pradesh, India`.
- **StackStrip:** a thin strip below the hero listing `Node.js`, `TypeScript`, `Express.js`,
  `MongoDB`, `PostgreSQL`, `Prisma`, `React`, `Next.js`, `Tailwind CSS`, `Docker`, `Git`.

### About
Two columns: a portrait/avatar-adjacent visual column and text. Content is the authentic
introduction — early-career engineer, backend and full-stack interest, enjoys understanding
systems behind the scenes, real client work plus independent full-stack builds, enjoys exploring
technologies and cost-effective engineering solutions, believes in understanding the problem
before choosing the technology, currently deepening backend architecture, databases, APIs,
deployment, and software engineering practices.

Includes an "Education" line: B.Tech CSE-IoT, G. Pullaiah College of Engineering and
Technology, Kurnool, 2025. And a "Looking for" line covering Junior Backend Developer,
Node.js Developer, Software Engineer, and Backend-Focused Full-Stack Developer roles, open to
relocation to Bengaluru and Hyderabad.

### Experience
Clear two-part structure distinguishing **professional client work** from **personal projects**.
- **Professional** — `Software Developer, Galacticos Media`, Kurnool, Andhra Pradesh,
  Feb 2026 – Present. Bullets:
  - Develop and maintain healthcare websites with Next.js, TypeScript, and Tailwind CSS.
  - Handle client requirements, SEO considerations, and hosting constraints.
  - Developed and deployed the Brain & Spine Centre website; converted a dynamic Next.js
    application into a static build because the client's Hostinger plan did not support Node.js.
  - Developed and deployed the Noble Multi Speciality Hospital website on Cloudflare Pages.
  - Independently handle deployment and ongoing maintenance.
  - Built a working **prototype** of a proposed hospital membership system — user registration,
    unique membership IDs, downloadable QR-coded cards, in-app card verification. Labelled
    explicitly as a prototype pending approval.
  - Built n8n automation workflows to publish content across Instagram, Facebook, and YouTube.
- **Personal** — FocusMate, referenced as a personal full-stack project and cross-linked to the
  Projects section.
- **Highlight (inside Experience, per user decision)** — the real GDSC GPCET Hackathon 2nd Place
  entry, kept with its existing photo, presented as a single highlight card. Not a nav section.
- **Education** — B.Tech CSE-IoT entry.

### Projects
- **Featured — FocusMate**, given a visually dominant card spanning the grid: larger type,
  accent-bordered frame, mono `FEATURED / PERSONAL PROJECT` eyebrow, a link to the live app
  and a link to the backend repo. Contains:
  - Description of the productivity application.
  - **My backend work:** APIs in Node.js + Express.js + TypeScript; MongoDB for data operations;
    JWT authentication; Cloudinary integration for PDF uploads; deployed on Render's free tier;
    frontend deployed on Vercel; UptimeRobot scheduled monitoring pinging the backend to
    reduce Render free-tier sleep delays.
  - **Features:** Pomodoro focus timer; visual note-taking via the Excalidraw React library;
    daily scheduler; YouTube study playlists (add links, play in-app); PDF library for study
    documents.
  - **AI ChatMate:** an AI chat assistant integrated through OpenRouter, implemented via Next.js
    API routes separately from the Express backend. Described as an integration, not a trained
    model or autonomous agent.
  - Tech tags: TypeScript, Next.js, Node.js, Express.js, MongoDB, Prisma ORM, JWT, Cloudinary,
    Render, Vercel.
- **Client projects grid** (2×2 on desktop), each with a status label:
  - **Brain & Spine Centre** — `LIVE` — https://brainandspinecentre.in/ — Next.js, TypeScript,
    Tailwind CSS; static build on Hostinger due to hosting limitations.
  - **Noble Multi Speciality Hospital** — `LIVE` — https://noblemultispecialityhospital.in/ —
    Cloudflare Pages; also developed the proposed membership system prototype.
  - **Galacticos Media Website** — `IN DEVELOPMENT` — https://galacticos-media-website.vercel.app/
  - **Sanjeevani Hospital Website** — `IN DEVELOPMENT` — https://sanjeevani-hospital-website-ashy.vercel.app/

  Status labels are visual badges: accent-tinted for `LIVE`, amber-tinted for `IN DEVELOPMENT`.
  In-development cards link to their preview and are explicitly labelled, never presented as
  shipped client products.

### Skills
Grouped by category, rendered as bordered cards with a mono category label and a wrap of
`Tag` pills. **No percentages, no proficiency levels.** Categories exactly as briefed:
Languages; Backend Development; Databases; Frontend Development; Tools, Infrastructure and
Deployment; AI-Assisted Development; Additional Knowledge.

### Engineering Approach
A 5-step numbered sequence (mono numbers, hairline separators) inside the Experience or
Skills area — final placement is a builder call; the section reads as a distinct band:
1. Understand the actual problem and business requirements.
2. Explore possible technical solutions.
3. Evaluate complexity, cost, maintainability, and available resources.
4. Choose a practical solution instead of overengineering.
5. Build, test, deploy, and improve iteratively.

Plus a closing line about exploring open-source tools and cost-effective infrastructure when
appropriate, using OmniRoute as an example of exploring alternative AI development tooling
(not as a claim of building an AI platform).

### Contact
- **Contact links** (primary, always functional): Email `jaggujagadeesh447@gmail.com` (mailto),
  Phone `+91 7396633113` (tel), GitHub, LinkedIn — each as a bordered card with icon, label,
  value, and a copy affordance for the email.
- **Contact form** (secondary): keeps `react-hook-form` + `zod` + EmailJS. When the three
  `VITE_EMAILJS_*` env vars are absent, the form renders a clear inline notice pointing to the
  direct links and mailto instead of failing on submit. `.env.example` is added documenting the
  three variables.

## 8. SEO and Metadata

In `index.html`:
- `<title>Chakali Jagadeesh — Backend-Focused Software Engineer</title>`
- Meta description naming the role, stack, and availability.
- `og:` and `twitter:` tags (type, title, description, url, image, card) — image points at
  `public/og-image.svg`, a generated 1200×630 card in the portfolio palette.
- `<link rel="canonical">`.
- JSON-LD `Person` script: name, jobTitle, email, telephone, url, sameAs (GitHub, LinkedIn),
  `alumniOf`, `worksFor`, `addressLocality` Kurnool / `addressRegion` Andhra Pradesh /
  `addressCountry` IN.
- `theme-color` meta for both schemes.
- Favicon switched from `./src/assets/jaggu-logo.png` (a source path — not served correctly in
  production) to `/jaggu-logo.png` copied into `public/`.

### Confirmed external URLs
All verified to return HTTP 200 during the build (2026-12-04):
`https://focus-mate-fe.vercel.app/`, `https://github.com/JagguJagadeesh/FocusMate-BE`,
`https://brainandspinecentre.in/`, `https://noblemultispecialityhospital.in/`,
`https://galacticos-media-website.vercel.app/`,
`https://sanjeevani-hospital-website-ashy.vercel.app/`, `https://github.com/JagguJagadeesh`.
The LinkedIn profile URL is user-supplied; it returns 999 to automated requests because
LinkedIn blocks bots, which is expected for a profile URL.

## 9. Accessibility
- Semantic landmarks: `<header>`, `<nav aria-label="Primary">`, `<main>`, `<section aria-labelledby>`,
  `<footer>`, one `<h1>` (hero), `<h2>` per section.
- All external links `target="_blank" rel="noopener noreferrer"`.
- Icon-only links carry `aria-label`; visible text accompanies decorative icons via `aria-hidden`.
- Visible focus rings (`focus-visible:ring-2 ring-accent`).
- Form labels tied to inputs via `htmlFor`/`id`; errors referenced with `aria-describedby` and
  `role="alert"`.
- Nav mobile drawer traps nothing but closes on `Escape` and on link click; `aria-expanded`
  on the toggle.
- Contrast: accent on canvas ≥ 4.5:1 for text usage in both themes.

## 10. File Changes

| Action | Path | Note |
|---|---|---|
| Modify | `index.html` | SEO metadata, fonts, favicon path, JSON-LD |
| Modify | `src/index.css` | `@theme` tokens, base resets, reduced-motion |
| Modify | `src/App.jsx` | New composition, nav, lazy sections |
| Replace | `src/data.js` | Removed; content moves to `src/data/*` |
| Add | `src/data/{profile,experience,projects,skills}.js` | All content |
| Add | `src/components/layout/{Navbar,Footer,Section}.jsx` | Layout primitives |
| Add | `src/components/ui/{Tag,SectionHeading,Reveal}.jsx` | UI primitives |
| Add | `src/components/home/{Hero,StackStrip}.jsx` | Home |
| Add | `src/components/about/About.jsx` | About |
| Add | `src/components/experience/{Experience,RoleCard,Approach,Education}.jsx` | Experience |
| Add | `src/components/projects/{Projects,FeaturedProject,ProjectCard}.jsx` | Projects |
| Add | `src/components/skills/{Skills,SkillGroup}.jsx` | Skills |
| Add | `src/components/contact/{Contact,ContactLinks,ContactForm}.jsx` | Contact |
| Delete | `src/components/{HeroSection,AboutSection,ProjectsSection,SkillsSection,AchievementsSection,ContactSection,Hero3DCard,Sidebar,Projects,SkillsCarousel,Achivements,Contact,CvBtn}.jsx` | Replaced by new structure |
| Delete | `src/assets/{aboutImg.png,blogs.png,iotsolutions.png,portfolio.png,reactprojects.png,stayfinder.png,wecare.png,jagguyt.webp}` | Unused after redesign (~7.6 MB) |
| Keep | `src/assets/{myimage.png,jaggu-logo.png,focusmate.png,gdsc.jpeg}` | Hero avatar, favicon, FocusMate visual, hackathon photo |
| Add | `.env.example` | EmailJS variable documentation |
| Add | `public/jaggu-logo.png` | Favicon source |
| Modify | `README.md` | Update blueprint to the new structure |

**Preserved invariant:** `localStorage` key `"theme"` + `dark` class on `<html>`.
**Preserved asset:** `public/JAGADEESH_CHAKALI_RESUME.pdf` remains downloadable from the Hero.

## 11. Verification

- `pnpm build` completes without errors (Vite production build).
- `pnpm lint` passes with no errors.
- Every internal `#anchor` resolves to an existing section id.
- Every external URL in the brief is present in the rendered output and opens in a new tab.
- Dark and light themes both render with correct contrast and no unstyled flash.
- Viewport checks at 375px, 768px, and 1440px — no horizontal overflow, no overlapping text.
- Keyboard traversal: nav → sections → links → form, with visible focus at every step.

## 12. Builder Decisions Left Open

These are recorded so the builder can proceed without further questions:
- Exact placement of the Engineering Approach band (Experience vs. Skills) — builder may
  choose the better reading order.
- Exact wording polish of headings and micro-copy, as long as it stays factual and matches
  the brief's tone.
- Whether the stack preview in the hero uses pills or mono text separators.

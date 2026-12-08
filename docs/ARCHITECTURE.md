# Architecture — Verified

*Generated from repository inspection on 2026-12-07. All paths and relationships verified from actual source code.*

---

## Application Type

**Single-Page Application (SPA)** with anchor-based navigation (no router library). All sections rendered on one page with `id` attributes for scroll navigation.

---

## Entry Points

| File | Purpose |
|------|---------|
| `index.html` | HTML entry, loads `/src/main.jsx` as module |
| `src/main.jsx` | React 19 `createRoot` mount into `#root` |
| `src/App.jsx` | Root component — layout, navbar, theme, section composition |

---

## Root Component: `src/App.jsx`

**Responsibilities**:
- Theme state (light/dark) — persisted in `localStorage` key `"theme"`, synced to `document.documentElement.classList`
- Scroll tracking — `scrollY`, `showScrollTop` state via window listener
- Mobile menu state — open/close, click-outside handling
- Section composition — lazy-loaded sections wrapped in `Suspense`
- Navbar — desktop nav + mobile hamburger, theme toggle, logo
- Sidebar — persistent desktop + mobile floating button
- Scroll-to-top button (appears after 500px scroll)
- Footer

**Lazy-Loaded Sections** (via `React.lazy` + `Suspense`):
```jsx
const Hero = lazy(() => import("./components/HeroSection.jsx"));
const About = lazy(() => import("./components/AboutSection.jsx"));
const Experience = lazy(() => import("./components/ExperienceSection.jsx"));
const Projects = lazy(() => import("./components/ProjectsSection.jsx"));
const Skills = lazy(() => import("./components/SkillsSection.jsx"));
const Education = lazy(() => import("./components/EducationSection.jsx"));
const Contact = lazy(() => import("./components/ContactSection.jsx"));
```

**Fallback**: Simple "Loading..." centered div.

---

## Section Components & Route IDs

| Section | Component | Route ID | Data Source |
|---------|-----------|----------|-------------|
| Hero | `HeroSection.jsx` | `#home` | `profile` (roles, title) |
| About | `AboutSection.jsx` | `#about` | `profile` (name, summary) |
| Experience | `ExperienceSection.jsx` | `#experience` | `profile.experience[]` |
| Projects | `ProjectsSection.jsx` | `#projects` | `data.js` (`data[]`) |
| Skills | `SkillsSection.jsx` | `#skills` | `profile.skills` |
| Education | `EducationSection.jsx` | `#education` | `profile.education[]` |
| Achievements | `AchievementsSection.jsx` | `#achievements` | `profile.achievements[]` |
| Contact | `ContactSection.jsx` | `#contact` | Form + EmailJS env vars |

**Note**: `AchievementsSection` is rendered but not listed in `navItems` (no nav link).

---

## Data Layer

### Primary Data Source: `src/data/profile.js`

Exports:
- `profile` — Complete professional profile object
- `navItems` — Navigation labels: `["About", "Experience", "Projects", "Skills", "Education", "Contact"]`

**Profile Structure**:
```js
{
  name, title, tagline, email, phone, location,
  github, linkedin, twitter, leetcode, portfolio,
  resume,           // "/Chakali_Jagadeesh_Resume.pdf"
  summary,          // string
  roles: [],        // for Hero typewriter
  skills: {         // categorized
    languages: [],
    frontend: [],
    backend: [],
    databases: [],
    deployment: [],
    automation: [],
    fundamentals: []
  },
  experience: [{ id, company, role, period, location, type, description: [], technologies: [] }],
  education: [{ id, degree, institution, period, location, grade, description: [], relevantCourses: [] }],
  achievements: [{ id, title, description, image, date, category, position, organization, skills: [] }],
  socialLinks: [{ name, icon, href, label }]  // icon = string key for component mapping
}
```

### Projects Catalog: `src/data.js`

Exports `data` array (8 projects):
```js
{ title, imgul (imported image), des (description), git (URL), view (URL) }
```
Images imported at top of file from `src/assets/`.

---

## Component Dependency Graph

```
App.jsx
├── Navbar (inline)
│   ├── Logo (ProfilePic from assets)
│   ├── Desktop Nav (navItems → anchor links)
│   ├── Theme Toggle (localStorage + matchMedia)
│   └── Mobile Menu Button → Mobile Menu (navItems)
├── Sidebar.jsx
│   ├── Desktop: socialLinks → icon mapping → external links
│   └── Mobile: floating button → AnimatePresence menu
├── Suspense (fallback)
│   ├── HeroSection.jsx
│   │   ├── Typewriter (profile.roles)
│   │   ├── CvBtn.jsx (profile.resume, profile.name)
│   │   └── Hero3DCard.jsx (assets/myimage.png)
│   ├── AboutSection.jsx (profile.name, profile.summary, assets/aboutImg.png)
│   ├── ExperienceSection.jsx (profile.experience[])
│   ├── ProjectsSection.jsx (data.js → data[])
│   ├── SkillsSection.jsx (profile.skills, inline skillCategories config)
│   ├── EducationSection.jsx (profile.education[])
│   ├── AchievementsSection.jsx (profile.achievements[])
│   └── ContactSection.jsx (EmailJS env vars, react-hook-form, zod)
└── Footer.jsx (profile.name, profile.tagline, profile.socialLinks)
```

---

## Shared Components

| Component | File | Used By | Props/Dependencies |
|-----------|------|---------|-------------------|
| `CvBtn` | `CvBtn.jsx` | `HeroSection` | `profile.resume`, `profile.name` |
| `Sidebar` | `Sidebar.jsx` | `App` | `profile.socialLinks` |
| `Footer` | `Footer.jsx` | `App` | `profile.name`, `profile.tagline`, `profile.socialLinks` |
| `Hero3DCard` | `Hero3DCard.jsx` | `HeroSection` | `assets/myimage.png`, `ModalContext` |

---

## Styling Architecture

**Tailwind CSS v4** with custom theme in `src/index.css`:

```css
@theme {
  --font-turret: "Turret Road", cursive;
  --width-128: 32rem;
  --screen-mobile: 480px;
  --screen-tablet: 640px;
  --screen-laptop: 1024px;
  --screen-desktop: 1280px;
  --perspective-1000: 1000px;
}

@custom-variant dark (&:where(.dark, .dark *));
```

**Global styles**:
- Font: `font-turret` on `body`
- Smooth scroll on `html`
- Custom scrollbar (violet gradient)
- Universal 0.2s transitions on color/background/border

**Dark mode**: Class-based (`.dark` on `<html>`), toggled via theme state in `App.jsx`.

---

## Animation Architecture

**Library**: Framer Motion 14.14.0

**Patterns used throughout**:
1. **Page-load animations**: `initial` → `animate` with `transition` (duration, delay, ease)
2. **Scroll-reveal**: `whileInView` + `viewport={{ once: true }}` on section wrappers
3. **Hover/tap**: `whileHover` (scale, y), `whileTap` (scale down)
4. **Staggered children**: `transition={{ delay: index * 0.1 }}` on mapped items
5. **Spring physics**: `type: "spring", stiffness: 300, damping: 20-30`
6. **AnimatePresence**: For mount/unmount (mobile menu, toasts, sidebar)

**Hero-specific**:
- Floating particles (8, randomized positions, infinite y/opacity animation)
- 3D card with `rotateX` spring animation
- Typewriter effect via `react-simple-typewriter`

---

## External Integrations

### EmailJS (Contact Form)
**File**: `src/components/ContactSection.jsx:44-63`
```js
await emailjs.sendForm(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  formRef.current,
  { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
)
```
**Validation**: Zod schema (name ≥2, valid email, message ≥15)
**Toasts**: react-toastify (success/error, responsive positioning)

### Social Links
All external links use `target="_blank" rel="noopener noreferrer"`

---

## Build & Output

**Vite build** → `dist/` directory (exists, 13:37 today)
- No custom build configuration
- Assets referenced via relative paths or imports
- Resume PDF served from `public/` (copied as-is)

---

## Important Architectural Constraints

| Constraint | Location | Implication |
|------------|----------|-------------|
| **Single profile source** | `profile.js` | All profile updates must go here |
| **Icon string mapping** | `Sidebar.jsx`, `Footer.jsx` | Duplicate switch statements — fragile |
| **Projects separate** | `data.js` vs `profile.js` | Two data files for similar content |
| **No router** | `App.jsx` | Anchor navigation only; no code splitting by route beyond lazy |
| **Env vars required** | `ContactSection.jsx` | Build fails at runtime if EmailJS vars missing |
| **Large images** | `src/assets/*.png` (1-1.8 MB) | No optimization; impacts load time |
| **No TypeScript types** | All `.jsx` | No compile-time data validation |
| **Achievements not in nav** | `navItems` vs `AchievementsSection` | Section exists but unreachable via navbar |

---

## Unresolved Architectural Questions

1. **Should `AchievementsSection` be added to `navItems`?** — Currently orphaned
2. **Consolidate `data.js` projects into `profile.js`?** — Would unify data source
3. **Extract icon mapping to shared utility?** — Eliminate duplicate switch statements
4. **Add TypeScript interfaces for profile data?** — Would catch data shape errors
5. **Image optimization strategy?** — Current assets are unoptimized
6. **Lazy-load images?** — Not currently implemented
7. **Error boundaries?** — None present; component errors could crash whole page
# Technical Stack — Verified

*Generated from repository inspection on 2026-12-07. All versions and configurations verified from actual files.*

---

## Framework & Runtime

| Component | Version | Source |
|-----------|---------|--------|
| **React** | 19.3.1 | `package.json:17-18` |
| **React DOM** | 19.3.1 | `package.json:18` |
| **Vite** | 8.4.1 | `package.json:40` |
| **@vitejs/plugin-react** | 6.3.1 | `package.json:31` |
| **Node.js** | Not specified in repo | No `.nvmrc`, no `engines` field in package.json |

**Module Type**: ESM (`"type": "module"` in package.json:5)

---

## Styling

| Component | Version | Source |
|-----------|---------|--------|
| **Tailwind CSS** | 4.3.5 | `package.json:39` |
| **@tailwindcss/postcss** | 4.3.5 | `package.json:28` |
| **@tailwindcss/line-clamp** | 0.4.4 | `package.json:27` |
| **autoprefixer** | 10.7.1 | `package.json:32` |
| **postcss** | 8.5.34 | `package.json:38` |

**Configuration**: `src/index.css` uses Tailwind v4 syntax:
- `@import "tailwindcss"` (v4 import)
- `@theme` block for custom tokens (font, widths, screens, perspective)
- `@custom-variant dark (&:where(.dark, .dark *))`

---

## Animation & UI Libraries

| Library | Version | Source |
|---------|---------|--------|
| **framer-motion** | 14.14.0 | `package.json:15` |
| **lucide-react** | 1.87.0 | `package.json:16` |
| **react-icons** | 5.7.0 | `package.json:20` |
| **react-simple-typewriter** | 5.0.1 | `package.json:21` |

---

## Forms & Validation

| Library | Version | Source |
|---------|---------|--------|
| **react-hook-form** | 7.92.0 | `package.json:19` |
| **@hookform/resolvers** | 7.0.10 | `package.json:14` |
| **zod** | 4.6.7 | `package.json:23` |

---

## External Integrations

| Library | Version | Source | Purpose |
|---------|---------|--------|---------|
| **@emailjs/browser** | 5.0.3 | `package.json:13` | Contact form submission |
| **react-toastify** | 11.2.0 | `package.json:22` | Toast notifications |

---

## Development Tooling

| Tool | Version | Source |
|------|---------|--------|
| **eslint** | 10.16.0 | `package.json:33` |
| **@eslint/js** | 10.0.1 | `package.json:26` |
| **eslint-plugin-react** | 7.37.5 | `package.json:34` |
| **eslint-plugin-react-hooks** | 7.1.1 | `package.json:35` |
| **eslint-plugin-react-refresh** | 0.5.8 | `package.json:36` |
| **globals** | 17.15.0 | `package.json:37` |
| **@types/react** | 19.3.3 | `package.json:29` |
| **@types/react-dom** | 19.3.0 | `package.json:30` |

---

## Package Manager

**pnpm** (verified):
- Lockfile: `pnpm-lock.yaml` (107,212 bytes)
- No `package-lock.json` or `yarn.lock` present
- All `node_modules` structured with `.pnpm/` directory

---

## Scripts

| Script | Command | Verified |
|--------|---------|----------|
| `dev` | `vite --host` | `package.json:7` |
| `build` | `vite build` | `package.json:8` |
| `lint` | `eslint .` | `package.json:9` |
| `preview` | `vite preview` | `package.json:10` |

**Missing**: No `test`, `typecheck`, `format` scripts configured.

---

## Build Configuration

| File | Key Points |
|------|------------|
| `vite.config.js` | Only React plugin; no aliases, no env config, no custom build options |
| `postcss.config.js` | Minimal (97 bytes) — likely just Tailwind PostCSS plugin |
| `index.html` | Standard Vite entry, `type="module"`, root `#root` |

---

## Linting Configuration

**File**: `eslint.config.js` (flat config)

- Targets: `**/*.{js,jsx}`
- ECMAScript: 2020 + latest features, JSX enabled
- Globals: `browser`
- React version: 19.3
- Plugins: `react`, `react-hooks`, `react-refresh`
- Rules: All recommended sets + `jsx-runtime` + hooks recommended
- `react/jsx-no-target-blank`: off
- `react-refresh/only-export-components`: warn (allowConstantExport: true)
- Ignores: `dist/`

---

## TypeScript

**Status**: Not configured as primary language
- Type definitions installed (`@types/react`, `@types/react-dom`)
- No `tsconfig.json` found
- Source files use `.jsx` extension
- No `typecheck` script in package.json

---

## Environment Variables

**Required** (from `src/components/ContactSection.jsx:49-54`):
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

**Not documented**: No `.env.example`, no `.env` in repo, no docs mentioning these.

---

## Git & CI

| Item | Status |
|------|--------|
| `.git` | Present |
| `.gitignore` | Basic (283 bytes) — likely ignores `node_modules`, `dist`, `.env` |
| CI config | None found (no `.github/`, no `.gitlab-ci.yml`, no `Jenkinsfile`) |
| Current branch | `feat-data-update` |
| Main branch | `main` |
| Git user | `JagguJagadeesh` |

---

## Key Assets (Verified in Repository)

| Asset | Path | Size | Used By |
|-------|------|------|---------|
| Resume PDF | `public/Chakali_Jagadeesh_Resume.pdf` | 56 KB | `CvBtn.jsx`, `profile.resume` |
| Hero image | `src/assets/myimage.png` | 1.5 MB | `Hero3DCard.jsx` |
| About image | `src/assets/aboutImg.png` | 1.0 MB | `AboutSection.jsx` |
| Achievement image | `src/assets/gdsc.jpeg` | 115 KB | `AchievementsSection.jsx` (via `profile.achievements[0].image`) |
| Project images | `src/assets/*.png, .webp` | 100 KB – 1.8 MB | `data.js` imports |
| Skill SVGs | `src/assets/skill-*.svg` | ~400 bytes – 4 KB | Not currently used in components |

---

## Unresolved Questions

1. **Node.js version requirement** — Not specified anywhere
2. **EmailJS environment variables** — Required but undocumented
3. **Test framework** — None configured; unclear if tests are expected
4. **TypeScript adoption** — Types installed but not used; intent unclear
5. **CI/CD** — No pipeline; deployment method unknown (Vercel URL in profile suggests Vercel)
6. **Image optimization** — Large PNGs (1-1.8 MB) served directly; no optimization pipeline visible
7. **Accessibility audit** — Not performed; ARIA present in some components but not systematic
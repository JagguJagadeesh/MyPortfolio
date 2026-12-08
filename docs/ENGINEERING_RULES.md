# Engineering Rules — Verified

*Generated from repository inspection on 2026-12-07. All commands and conventions verified from actual repository configuration.*

---

## Package Manager

**Use pnpm exclusively.**

| Action | Command |
|--------|---------|
| Install dependencies | `pnpm install` |
| Add dependency | `pnpm add <pkg>` |
| Add dev dependency | `pnpm add -D <pkg>` |
| Remove dependency | `pnpm remove <pkg>` |
| Run script | `pnpm run <script>` |

**Do not**:
- Use `npm` or `yarn`
- Regenerate `pnpm-lock.yaml` without justification
- Create `package-lock.json` or `yarn.lock`

---

## Development Commands

| Task | Command | Verified |
|------|---------|----------|
| Start dev server | `pnpm run dev` | ✅ `package.json:7` |
| Build for production | `pnpm run build` | ✅ `package.json:8` |
| Preview production build | `pnpm run preview` | ✅ `package.json:10` |
| Lint all files | `pnpm run lint` | ✅ `package.json:9` |

**Not available** (not configured):
- Type checking — No `tsc` or `typecheck` script
- Tests — No test framework, no `test` script
- Formatting — No Prettier, no `format` script

---

## Git Workflow

| Rule | Details |
|------|---------|
| **Branch naming** | Current: `feat-data-update` (feature branches) |
| **Main branch** | `main` |
| **Commit attribution** | End messages with: `Co-Authored-By: Claude Code <noreply@anthropic.com>` |
| **PR description** | End with: `🤖 Generated with [Claude Code](https://claude.com/claude-code)` |
| **Pre-commit** | No husky/pre-commit hooks configured |
| **Pre-push** | No automated checks |

**Before committing**:
1. Run `pnpm run lint` — must pass
2. Run `pnpm run build` — must succeed
3. Check `git status` — only intended changes staged

---

## Code Conventions (Verified from Repository)

### File Organization
- Components: `src/components/` — PascalCase `.jsx` files
- Data: `src/data/profile.js` (profile), `src/data.js` (projects)
- Assets: `src/assets/` (images, SVGs), `public/` (static files like resume)
- Styles: `src/index.css` (global + Tailwind theme)

### Imports
- React: `import { useState, useEffect } from "react"` (named imports)
- Framer Motion: `import { motion, AnimatePresence } from "framer-motion"`
- Icons: Direct from packages (`react-icons/fa`, `react-icons/fi`, etc.)
- Internal: Relative paths (`../data/profile`, `./CvBtn.jsx`)
- Assets: Direct imports (`import HeroImage from "../assets/myimage.png"`)

### Component Patterns
```jsx
// Lazy loading in App.jsx
const SectionName = lazy(() => import("./components/SectionName.jsx"));

// Framer Motion animations
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
/>

// Dark mode aware classes
className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white"
```

### Data Access
- **Always** import from `../data/profile` for profile data
- **Always** import from `../data` for projects data
- **Never** duplicate profile data in component files
- **Never** hardcode personal info (name, email, links) in components

### Styling
- Tailwind utility classes only — no custom CSS files beyond `index.css`
- Use `dark:` variant for dark mode (class-based on `<html>`)
- Responsive: mobile-first (`sm:`, `md:`, `lg:`, `xl:`)
- Custom theme tokens from `index.css` available (e.g., `font-turret`, `screen-mobile`)

### Animations
- Framer Motion for all animations
- `whileInView` + `viewport={{ once: true }}` for scroll reveal
- `whileHover` / `whileTap` for interactions
- Spring transitions: `type: "spring", stiffness: 300, damping: 20-30`
- Stagger delays: `delay: index * 0.1` or similar

### Forms & Validation
- `react-hook-form` + `zod` resolver
- Schema defined inline or nearby
- EmailJS for submission (requires env vars)
- `react-toastify` for feedback

---

## Environment Variables

**Required for contact form** (runtime, not build):
```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

**Not in repo**: No `.env`, `.env.example`, `.env.local`, `.env.production`
**Action**: Create `.env.local` for local development (gitignored)

---

## Asset Handling

| Asset Type | Location | Import Method |
|------------|----------|---------------|
| Images (components) | `src/assets/` | `import img from "../assets/file.png"` |
| Resume PDF | `public/` | Direct path: `/Chakali_Jagadeesh_Resume.pdf` |
| Static files | `public/` | Direct path: `/filename.ext` |

**Image optimization**: None configured. Large PNGs (1-1.8 MB) served directly.

---

## Validation Checklist (Before Claiming Complete)

| Check | Command | Expected |
|-------|---------|----------|
| Lint passes | `pnpm run lint` | Exit code 0, no errors |
| Build succeeds | `pnpm run build` | Exit code 0, `dist/` created |
| Preview works | `pnpm run preview` | Server starts, no console errors |
| Dev server | `pnpm run dev` | Server starts, HMR works |

**Never claim success without running the above and reporting actual output.**

---

## Prohibited Actions (Without Explicit Authorization)

- Deploy the website
- Modify production infrastructure
- Change environment variables in deployment
- Upgrade dependencies (especially React, Vite, Tailwind major versions)
- Switch package managers
- Regenerate lockfiles
- Add test frameworks
- Add TypeScript configuration
- Modify CI/CD (none exists)
- Delete or overwrite user files

---

## Change Management

For any non-trivial change:

1. **Inspect** — Read relevant files, understand dependencies
2. **Plan** — Write short implementation plan (affected files, data flow)
3. **Implement** — Smallest complete change set
4. **Validate** — Run `pnpm run lint` + `pnpm run build`
5. **Review** — Check `git diff`, verify no unintended changes
6. **Report** — List modified files, validation results, remaining risks

---

## Unresolved Engineering Questions

1. **Should Prettier be added?** — No formatting tool currently
2. **Should TypeScript be adopted?** — Types installed but unused
3. **Should tests be added?** — No test infrastructure
4. **Should Husky/pre-commit be added?** — No git hooks
5. **Image optimization pipeline?** — Large assets impact performance
6. **Bundle analysis?** — No `vite-bundle-analyzer` or similar configured
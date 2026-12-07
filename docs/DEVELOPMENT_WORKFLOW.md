# Development Workflow — Verified

*Generated from repository inspection on 2026-12-07. All steps verified from actual repository configuration and scripts.*

---

## Prerequisites

| Requirement | Status |
|-------------|--------|
| Node.js | Not specified in repo (no `.nvmrc`, no `engines` field) |
| pnpm | Required (lockfile present) |
| Git | Available (`.git` present) |

**Recommended**: Use Node.js 18+ (Vite 8 requirement) or 20+ (React 19 recommendation).

---

## Initial Setup

```bash
# Clone repository
git clone <repository-url>
cd MyPortfolio

# Install dependencies (uses pnpm)
pnpm install

# Create environment file for contact form
cp .env.example .env.local 2>/dev/null || cat > .env.local << 'EOF'
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
EOF

# Start development server
pnpm run dev
```

**Dev server**: Runs on `http://localhost:5173` (Vite default) with `--host` flag for network access.

---

## Daily Development Workflow

### 1. Start Working
```bash
git checkout main
git pull origin main
git checkout -b feat/your-feature-name
```

### 2. Make Changes
- Follow conventions in `ENGINEERING_RULES.md`
- Edit files in `src/` (components, data, styles)
- Add assets to `src/assets/` or `public/` as appropriate

### 3. Validate Locally
```bash
# Lint (must pass)
pnpm run lint

# Build (must succeed)
pnpm run build

# Optional: Preview production build
pnpm run preview
```

### 4. Commit
```bash
git add -A
git commit -m "feat: your descriptive message

Co-Authored-By: Claude Code <noreply@anthropic.com>"
```

### 5. Push & PR
```bash
git push origin feat/your-feature-name
# Open PR via GitHub/GitLab UI
# PR description ends with:
# 🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

---

## Common Tasks

### Update Profile Data
**Files**: `src/data/profile.js` (primary), `src/data.js` (projects)

```bash
# Edit profile.js for: name, title, summary, skills, experience, education, achievements, socialLinks
# Edit data.js for: project list, descriptions, images
# Replace resume: public/Chakali_Jagadeesh_Resume.pdf
# Replace images: src/assets/*.png, .webp, .jpeg

# Validate
pnpm run lint && pnpm run build
```

### Add a Project
1. Add image to `src/assets/` (optimize first — current images are 1-1.8 MB)
2. Import in `src/data.js`:
   ```js
   import newProjectImg from "./assets/new-project.png";
   ```
3. Add entry to `data` array in `src/data.js`
4. Run `pnpm run build`

### Add Experience/Education/Achievement
1. Add entry to appropriate array in `src/data/profile.js`
2. For achievements: add image to `src/assets/` and reference in `image` field
3. Run `pnpm run lint && pnpm run build`

### Modify Styling
**File**: `src/index.css` (Tailwind theme tokens) or component classes directly

```css
/* In index.css @theme block */
@theme {
  --color-brand-primary: #your-color;
  --font-custom: "Your Font", sans-serif;
}
```

```jsx
/* In component */
className="bg-brand-primary text-white font-custom"
```

### Modify Animations
**Library**: Framer Motion — edit component files directly

Common patterns:
```jsx
// Scroll reveal
<motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} />

// Hover/tap
<motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} />

// Staggered children
{items.map((item, i) => (
  <motion.div key={item.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay: i * 0.1}} />
))}
```

---

## Validation Gates

### Pre-Commit (Manual — No Hooks)
```bash
pnpm run lint   # Must pass
pnpm run build  # Must succeed
```

### Pre-Push (Manual)
```bash
pnpm run lint && pnpm run build
# Test manually in browser if UI changes
```

### CI/CD (Not Configured)
No automated pipeline exists. All validation is local.

---

## Troubleshooting

| Issue | Resolution |
|-------|------------|
| `pnpm run lint` fails | Fix ESLint errors shown; check `eslint.config.js` rules |
| `pnpm run build` fails | Check Vite output; common: missing env vars, import errors |
| Contact form doesn't work | Verify `.env.local` has all 3 EmailJS vars; check browser console |
| Images not loading | Check import paths in `data.js`; verify file exists in `src/assets/` |
| Dark mode not persisting | Check `localStorage.getItem("theme")` in DevTools; verify `App.jsx` logic |
| Font not loading | Check `@import` in `index.css`; verify Google Fonts accessible |

---

## Performance Considerations

| Current State | Recommendation |
|---------------|----------------|
| Images 1-1.8 MB PNG | Optimize with `sharp`, `imagemin`, or online tools; consider WebP/AVIF |
| No lazy-loading images | Add `loading="lazy"` to `<img>` or use `IntersectionObserver` |
| No bundle analysis | Add `vite-bundle-analyzer` for inspection |
| All sections lazy-loaded | Good — code splitting by section |
| No service worker | Consider for offline/caching |

---

## Deployment (Not Documented in Repo)

**Evidence suggests Vercel** (`portfolio: "https://jagadeesh-psi-nine-26.vercel.app"` in profile.js)

**Likely steps**:
1. Push to GitHub
2. Import in Vercel
3. Add EmailJS env vars in Vercel dashboard
4. Deploy

**Not verified**: No `vercel.json`, no deployment scripts, no documented process.

---

## Unresolved Workflow Questions

1. **Node.js version** — Should `.nvmrc` or `engines` be added?
2. **Pre-commit hooks** — Should Husky + lint-staged be added?
3. **Prettier** — Should formatting be standardized?
4. **Tests** — Should Vitest/Playwright be added?
5. **TypeScript** — Should migration be planned?
6. **CI/CD** — Should GitHub Actions be added for lint+build?
7. **Image optimization** — Should build-time optimization be added?
8. **Deployment docs** — Should `DEPLOYMENT.md` be created?
# Iron Man / Stark Industries Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the existing React portfolio into a cohesive Iron Man/Stark Industries themed experience using the specified color palette and design language, maintaining all existing functionality while elevating the visual identity.

**Architecture:** The implementation follows a layered approach: (1) Define the theme as CSS custom properties in the global stylesheet, (2) Replace all existing color references across components with theme tokens, (3) Add Stark Industries visual elements (arc reactor glows, HUD-style elements, metallic textures), (4) Enhance animations with theme-appropriate effects, (5) Verify the complete experience works in both light and dark modes.

**Tech Stack:** React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Icons

**Spec:** This plan implements the Iron Man theme defined by the user with these exact colors:
- Armor Red `#B5121B` — Primary buttons, brand accents
- Iron Man Crimson `#E62429` — Hover effects, highlights
- Metallic Gold `#D4A843` — Headings, icons, premium accents
- Armor Gold `#F5C542` — Active states, glowing details
- Arc Reactor Blue `#00CFFF` — Technology accents, interactive elements
- Titanium Silver `#A7ADB4` — Borders, metallic details
- Obsidian Black `#090B10` — Main background
- Armor Graphite `#171B22` — Cards, secondary backgrounds
- Reactor White `#F5F7FA` — Main typography

## Global Constraints

- All color values must use the exact hex codes specified above — no approximations
- Dark mode is the primary/default theme (Obsidian Black background); light mode must also work elegantly
- Existing component structure and lazy-loading must be preserved
- All Framer Motion animations must continue working
- Responsive breakpoints (mobile 480px, tablet 640px, laptop 1024px, desktop 1280px) must be maintained
- The Turret Road font must remain the primary typeface
- Theme tokens must be defined as CSS custom properties for dynamic switching

## Review Focus

1. **Color token completeness** — Every hardcoded color in components must be replaced with a theme token; search for `#` and `rgb(` `hsl(` patterns to catch stragglers
2. **Dark mode default** — The initial render must use dark theme colors without flash; verify `localStorage` theme persistence works
3. **Contrast compliance** — Reactor White on Obsidian Black, Armor Gold on Armor Graphite must meet WCAG AA; test with browser devtools
4. **Animation performance** — New glow/pulse effects must not cause layout thrashing; prefer `transform` and `opacity` animations
5. **Mobile touch targets** — Buttons and interactive elements must maintain minimum 44×44px hit areas on mobile

---

### Task 1: Define Theme Tokens in Global CSS

**Files:**
- Modify: `src/index.css:1-47`

**Interfaces:**
- Consumes: None (foundational task)
- Produces: CSS custom properties `--color-*` for all 9 theme colors plus semantic aliases (`--color-bg-primary`, `--color-bg-card`, `--color-text-primary`, `--color-accent-primary`, `--color-accent-hover`, `--color-accent-tech`, `--color-border`, `--color-glow`)

- [ ] **Step 1: Write the failing test**

```bash
# Verify theme tokens exist in computed styles
# Run in browser console after dev server starts:
getComputedStyle(document.documentElement).getPropertyValue('--color-armor-red')
```

- [ ] **Step 2: Run test to verify it fails**

Run: Start dev server (`pnpm dev`), open browser devtools, check computed styles on `:root`
Expected: Theme tokens return empty string or undefined

- [ ] **Step 3: Implement theme tokens in `src/index.css`**

Replace the `@theme` block with comprehensive CSS custom properties defining all 9 Iron Man colors plus semantic aliases for both light and dark modes. Use `@media (prefers-color-scheme: dark)` and `.dark` class for dark mode. Keep existing font, scrollbar, and transition styles.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, inspect `:root` computed styles in browser
Expected: All `--color-*` tokens return correct hex values

- [ ] **Step 5: Commit**

```bash
git add src/index.css
git commit -m "feat: define Iron Man theme tokens as CSS custom properties"
```

---

### Task 2: Update App.jsx Root Layout & Navbar Theme

**Files:**
- Modify: `src/App.jsx:1-286`

**Interfaces:**
- Consumes: Theme tokens from Task 1 (via CSS)
- Produces: Themed navbar, mobile menu, scroll-to-top button, theme toggle with Arc Reactor Blue icon

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification checklist:
# - Navbar background uses Armor Graphite with Titanium Silver border
# - Logo border uses Armor Red
# - Nav links use Reactor White with Arc Reactor Blue hover underline
# - Theme toggle shows Arc Reactor Blue sun/moon icons
# - Mobile menu uses Armor Graphite background
# - Scroll-to-top uses Armor Red gradient
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, inspect navbar elements in browser
Expected: Current violet/purple colors visible

- [ ] **Step 3: Implement themed navbar in `src/App.jsx`**

Replace all inline styles and Tailwind color classes:
- Header backdrop: `bg-armor-graphite/90` dark, `bg-reactor-white/90` light
- Border: `border-titanium-silver/30` dark, `border-titanium-silver/20` light
- Logo border: `border-armor-red`
- Name gradient: `from-armor-red via-iron-man-crimson to-metallic-gold`
- Nav links: `text-reactor-white` dark, `text-armor-graphite` light; hover `text-arc-reactor-blue`
- Nav underline: `bg-arc-reactor-blue`
- Theme toggle: `bg-armor-graphite` dark, `bg-titanium-silver/20` light; icons `text-arc-reactor-blue`
- Mobile menu: `bg-armor-graphite/95` dark, `bg-reactor-white/95` light; border `border-titanium-silver/30`
- Scroll-to-top: `bg-gradient-to-r from-armor-red to-iron-man-crimson`

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify all navbar elements match theme
Expected: Iron Man colors throughout navbar

- [ ] **Step 5: Commit**

```bash
git add src/App.jsx
git commit -m "feat: apply Iron Man theme to navbar, mobile menu, and scroll controls"
```

---

### Task 3: Theme HeroSection.jsx

**Files:**
- Modify: `src/components/HeroSection.jsx:1-107`

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Themed hero with Arc Reactor Blue particles, Armor Red gradient name, Metallic Gold typewriter text, Armor Gold CTA button

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification:
# - Floating particles use Arc Reactor Blue
# - "HEY, I'M" text uses Reactor White
# - Typewriter cycles through roles in Metallic Gold gradient
# - Description uses Reactor White with Armor Red accents
# - CvBtn (imported) will be themed in its own task
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, scroll to hero section
Expected: Current violet/purple/indigo gradient colors

- [ ] **Step 3: Implement themed hero in `src/components/HeroSection.jsx`**

- Particle divs: `bg-arc-reactor-blue/30` with animate `opacity: [0.2, 0.6, 0.2]`
- "HEY, I'M": `text-reactor-white` dark, `text-armor-graphite` light
- Typewriter span: `bg-gradient-to-r from-metallic-gold via-armor-gold to-metallic-gold bg-clip-text text-transparent`
- Description: `text-reactor-white/80` dark, `text-armor-graphite/80` light; accent spans `text-armor-red` dark, `text-iron-man-crimson` light
- CvBtn handled separately

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify hero section
Expected: Arc Reactor Blue particles, Metallic Gold typewriter, Armor Red accents

- [ ] **Step 5: Commit**

```bash
git add src/components/HeroSection.jsx
git commit -m "feat: apply Iron Man theme to Hero section"
```

---

### Task 4: Theme Hero3DCard.jsx & CvBtn.jsx

**Files:**
- Modify: `src/components/Hero3DCard.jsx` (need to read first)
- Modify: `src/components/CvBtn.jsx` (need to read first)

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Themed 3D card with Arc Reactor glow, themed CV download button

- [ ] **Step 1: Read both components to understand structure**

```bash
cat src/components/Hero3DCard.jsx
cat src/components/CvBtn.jsx
```

- [ ] **Step 2: Write the failing test**

```bash
# Hero3DCard: Card border glow uses Arc Reactor Blue, inner elements use Metallic Gold
# CvBtn: Background Armor Red gradient, hover Iron Man Crimson, text Reactor White
```

- [ ] **Step 3: Implement theming in both files**

Apply theme tokens to all hardcoded colors. Hero3DCard: border `border-arc-reactor-blue/30`, glow `shadow-[0_0_30px_#00CFFF]`. CvBtn: `bg-gradient-to-r from-armor-red to-iron-man-crimson` hover `from-iron-man-crimson to-armor-red`.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify both components
Expected: Themed 3D card and CV button

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero3DCard.jsx src/components/CvBtn.jsx
git commit -m "feat: apply Iron Man theme to Hero3DCard and CvBtn"
```

---

### Task 5: Theme AboutSection.jsx

**Files:**
- Modify: `src/components/AboutSection.jsx:1-77`

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Themed about section with Armor Graphite card, Metallic Gold heading, Arc Reactor Blue divider, Titanium Silver border

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification:
# - Section bg: Armor Graphite (dark) / Reactor White (light)
# - "About Me" heading: Metallic Gold gradient
# - Divider: Arc Reactor Blue
# - Image container border: Titanium Silver
# - Content text: Reactor White/Armor Graphite
# - CTA button: Armor Red gradient
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, scroll to About
Expected: Current violet theme

- [ ] **Step 3: Implement themed about in `src/components/AboutSection.jsx`**

- Section: `bg-armor-graphite` dark, `bg-reactor-white` light
- Heading: `bg-gradient-to-r from-metallic-gold via-armor-gold to-metallic-gold bg-clip-text text-transparent`
- Divider: `bg-arc-reactor-blue`
- Image wrapper: `border-titanium-silver/30` `bg-gradient-to-br from-armor-red/20 to-iron-man-crimson/20`
- Paragraph: `text-reactor-white/80` dark, `text-armor-graphite/80` light
- CTA: `bg-gradient-to-r from-armor-red to-iron-man-crimson` hover `from-iron-man-crimson to-armor-red`

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify About section
Expected: Iron Man themed about section

- [ ] **Step 5: Commit**

```bash
git add src/components/AboutSection.jsx
git commit -m "feat: apply Iron Man theme to About section"
```

---

### Task 6: Theme ProjectsSection.jsx

**Files:**
- Modify: `src/components/ProjectsSection.jsx:1-171`

**Interfaces:**
- Consumes: Theme tokens from Task 1, `data.js` (unchanged)
- Produces: Themed projects grid with Armor Graphite cards, Metallic Gold titles, Arc Reactor Blue links, Armor Red "Live" buttons

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification:
# - Section bg: Armor Graphite (dark) / Reactor White (light) — note: currently zinc-50/zinc-950
# - Header "My Projects": Metallic Gold gradient
# - Divider: Arc Reactor Blue
# - Project cards: bg-armor-graphite dark, bg-reactor-white light; border titanium-silver
# - Project titles: Metallic Gold
# - Description: Reactor White/Armor Graphite
# - GitHub button: border Titanium Silver, hover Arc Reactor Blue
# - Live button: Armor Red gradient
# - Load more button: Armor Red gradient
# - Progress text: Reactor White/Armor Graphite muted
# - "All projects loaded" card: Armor Red/Metallic Gold accents
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, scroll to Projects
Expected: Current zinc/violet theme

- [ ] **Step 3: Implement themed projects in `src/components/ProjectsSection.jsx`**

Systematic replacement of all color classes. Key mappings:
- `bg-zinc-50 dark:bg-zinc-950` → `bg-reactor-white dark:bg-armor-graphite`
- `bg-white dark:bg-zinc-900` (cards) → `bg-reactor-white dark:bg-armor-graphite`
- `border-zinc-200 dark:border-zinc-700` → `border-titanium-silver/30`
- `text-zinc-800 dark:text-white` → `text-armor-graphite dark:text-reactor-white`
- `text-zinc-600 dark:text-zinc-400` → `text-armor-graphite/70 dark:text-reactor-white/70`
- `bg-violet-600` → `bg-gradient-to-r from-armor-red to-iron-man-crimson`
- `text-violet-600` → `text-arc-reactor-blue`
- `bg-violet-50 dark:bg-violet-900/20` → `bg-armor-red/10 dark:bg-armor-red/20`
- `border-violet-200 dark:border-violet-800` → `border-armor-red/30`

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify Projects section
Expected: Fully themed projects section

- [ ] **Step 5: Commit**

```bash
git add src/components/ProjectsSection.jsx
git commit -m "feat: apply Iron Man theme to Projects section"
```

---

### Task 7: Theme SkillsSection.jsx

**Files:**
- Modify: `src/components/SkillsSection.jsx:1-79`

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Themed skills with Armor Graphite category cards, Metallic Gold category titles, Arc Reactor Blue skill tags

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification:
# - Section bg: Armor Graphite (dark) / Reactor White (light)
# - "Tech Stack" heading: Metallic Gold gradient
# - Divider: Arc Reactor Blue
# - Category cards: bg-armor-graphite dark, bg-reactor-white light; border titanium-silver
# - Category titles: Metallic Gold
# - Skill tags: bg-titanium-silver/10 dark:bg-titanium-silver/20; border titanium-silver/30; text Reactor White/Armor Graphite; hover border Arc Reactor Blue, text Arc Reactor Blue
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, scroll to Skills
Expected: Current violet/zinc theme

- [ ] **Step 3: Implement themed skills in `src/components/SkillsSection.jsx`**

Replace all color classes with theme tokens. Skill tag base: `bg-titanium-silver/10 dark:bg-titanium-silver/20 border-titanium-silver/30 text-reactor-white dark:text-armor-graphite`. Hover: `border-arc-reactor-blue text-arc-reactor-blue`.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify Skills section
Expected: Iron Man themed skills

- [ ] **Step 5: Commit**

```bash
git add src/components/SkillsSection.jsx
git commit -m "feat: apply Iron Man theme to Skills section"
```

---

### Task 8: Theme ContactSection.jsx

**Files:**
- Modify: `src/components/ContactSection.jsx:1-302`

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Themed contact form with Armor Graphite form card, Metallic Gold labels, Arc Reactor Blue focus rings, Armor Red submit button

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification:
# - Section bg: Armor Graphite with subtle Arc Reactor Blue glow blobs
# - "Get In Touch" heading: Metallic Gold gradient
# - Divider: Arc Reactor Blue gradient
# - Form card: bg-armor-graphite dark, bg-reactor-white light; border titanium-silver
# - "Let's Work Together": Metallic Gold
# - Labels: Metallic Gold with Arc Reactor Blue icons
# - Inputs: bg-titanium-silver/10 dark:bg-titanium-silver/20; border titanium-silver/30; focus ring Arc Reactor Blue
# - Placeholders: Reactor White/Armor Graphite muted
# - Error text: Iron Man Crimson
# - Submit button: Armor Red gradient hover Iron Man Crimson
# - Toast container: themed to match
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, scroll to Contact
Expected: Current violet/zinc theme

- [ ] **Step 3: Implement themed contact in `src/components/ContactSection.jsx`**

Comprehensive replacement. Key mappings:
- Section: `bg-armor-graphite` with `absolute` Arc Reactor Blue glow blobs
- Heading gradient: `from-metallic-gold via-armor-gold to-metallic-gold`
- Divider: `bg-gradient-to-r from-arc-reactor-blue to-metallic-gold`
- Form card: `bg-reactor-white dark:bg-armor-graphite border-titanium-silver/30`
- Labels: `text-metallic-gold` with `text-arc-reactor-blue` icons
- Inputs: `bg-titanium-silver/10 dark:bg-titanium-silver/20 border-titanium-silver/30 focus:ring-arc-reactor-blue`
- Submit: `bg-gradient-to-r from-armor-red to-iron-man-crimson hover:from-iron-man-crimson hover:to-armor-red`
- Error: `text-iron-man-crimson`

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify Contact section including form interactions
Expected: Fully themed contact form

- [ ] **Step 5: Commit**

```bash
git add src/components/ContactSection.jsx
git commit -m "feat: apply Iron Man theme to Contact section"
```

---

### Task 9: Theme AchievementsSection.jsx

**Files:**
- Modify: `src/components/AchievementsSection.jsx:1-167`

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Themed achievements with Armor Graphite cards, Metallic Gold titles, Armor Gold badges, Arc Reactor Blue accents

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification:
# - Section bg: Armor Graphite with Arc Reactor Blue glow blobs
# - "Achievements" heading: Metallic Gold gradient with HiSparkles icons in Arc Reactor Blue
# - Divider: Arc Reactor Blue to Metallic Gold gradient
# - Cards: bg-armor-graphite/80 dark:bg-armor-graphite/80; backdrop-blur; border titanium-silver/30
# - Hover: shadow with Arc Reactor Blue glow
# - Badge: Armor Gold gradient (yellow-400 to-orange-500 → armor-gold to-metallic-gold)
# - Image overlay: Arc Reactor Blue gradient
# - Title: Metallic Gold hover Arc Reactor Blue
# - Meta text: Reactor White/Armor Graphite muted
# - Description: Reactor White/Armor Graphite
# - Skill tags: bg-armor-red/20 text-armor-gold
# - Stats divider: titanium-silver
# - CTA card: bg-armor-red/10 border-armor-red/30; text armor-gold
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, scroll to Achievements
Expected: Current violet/purple theme

- [ ] **Step 3: Implement themed achievements in `src/components/AchievementsSection.jsx`**

Replace all color classes. Key mappings:
- Yellow/orange badge gradient → `from-armor-gold to-metallic-gold`
- Violet/purple glows → Arc Reactor Blue (`#00CFFF`)
- Zinc backgrounds → Armor Graphite / Reactor White
- Violet text → Metallic Gold / Arc Reactor Blue
- Violet borders → Titanium Silver / Armor Red

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify Achievements section
Expected: Iron Man themed achievements

- [ ] **Step 5: Commit**

```bash
git add src/components/AchievementsSection.jsx
git commit -m "feat: apply Iron Man theme to Achievements section"
```

---

### Task 10: Theme Footer.jsx & Sidebar.jsx

**Files:**
- Modify: `src/components/Footer.jsx:1-78`
- Modify: `src/components/Sidebar.jsx:1-81`

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Themed footer with Metallic Gold name, Arc Reactor Blue social icons, Armor Red heart; themed sidebar with Arc Reactor Blue icons

- [ ] **Step 1: Write the failing test**

```bash
# Footer:
# - Bg: Armor Graphite gradient
# - Name: Metallic Gold gradient
# - Title: Reactor White/Armor Graphite
# - Social icons: bg-titanium-silver/20; hover bg-arc-reactor-blue; icon color Reactor White
# - Divider: Arc Reactor Blue gradient
# - Copyright: Reactor White/Armor Graphite; React/React blue/cyan → Arc Reactor Blue / Metallic Gold
# - Heart: Armor Red

# Sidebar (desktop):
# - Icons: Reactor White/Armor Graphite; hover Arc Reactor Blue
# Mobile floating button:
# - Bg: Armor Red gradient
# - Panel: bg-reactor-white dark:bg-armor-graphite
# - Icons: Arc Reactor Blue
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, check footer and sidebar
Expected: Current violet/zinc theme

- [ ] **Step 3: Implement themed footer and sidebar**

Footer: Replace gradient `from-zinc-900 via-zinc-800 to-zinc-900` → `from-armor-graphite via-obsidian-black to-armor-graphite`. Social buttons: `bg-titanium-silver/20 hover:bg-arc-reactor-blue`. Icons: `text-reactor-white` hover `text-obsidian-black`. Copyright tech names: `text-arc-reactor-blue` and `text-metallic-gold`.

Sidebar: Desktop icons `text-reactor-white dark:text-armor-graphite hover:text-arc-reactor-blue`. Mobile button: `bg-gradient-to-r from-armor-red to-iron-man-crimson`. Panel: `bg-reactor-white dark:bg-armor-graphite`. Icons: `text-arc-reactor-blue`.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify footer and sidebar (desktop and mobile)
Expected: Iron Man themed footer and sidebar

- [ ] **Step 5: Commit**

```bash
git add src/components/Footer.jsx src/components/Sidebar.jsx
git commit -m "feat: apply Iron Man theme to Footer and Sidebar"
```

---

### Task 11: Add Stark Industries Visual Enhancements

**Files:**
- Modify: `src/index.css` (add keyframes, utilities)
- Modify: `src/components/Hero3DCard.jsx` (arc reactor glow)
- Modify: `src/App.jsx` (subtle HUD line accents on scroll)

**Interfaces:**
- Consumes: Theme tokens from Task 1
- Produces: Arc Reactor pulse animation, HUD-style scan lines, metallic noise texture utility, glow utilities

- [ ] **Step 1: Write the failing test**

```bash
# Visual verification:
# - Arc Reactor pulse keyframe available: @keyframes arc-reactor-pulse
# - HUD scan line keyframe: @keyframes hud-scan
# - Utility classes: .arc-glow, .hud-line, .metallic-texture
# - Hero3DCard has animated Arc Reactor glow
# - Navbar has subtle top HUD line on scroll
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, check for animations/utilities
Expected: None exist yet

- [ ] **Step 3: Implement enhancements in `src/index.css` and components**

Add to `index.css`:
```css
@keyframes arc-reactor-pulse {
  0%, 100% { box-shadow: 0 0 20px #00CFFF, 0 0 40px #00CFFF80, 0 0 60px #00CFFF40; }
  50% { box-shadow: 0 0 30px #00CFFF, 0 0 60px #00CFFF80, 0 0 90px #00CFFF40; }
}
@keyframes hud-scan {
  0% { transform: translateY(-100%); opacity: 0; }
  50% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}
.arc-glow { animation: arc-reactor-pulse 2s ease-in-out infinite; }
.hud-line { position: fixed; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, #00CFFF, transparent); animation: hud-scan 3s linear infinite; pointer-events: none; z-index: 100; opacity: 0.3; }
.metallic-texture { background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><filter id='noise'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23noise)' opacity='0.03'/></svg>"); }
```

Apply `.arc-glow` to Hero3DCard reactor element. Add conditional `.hud-line` to App.jsx when `scrollY > 100`.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, verify animations and effects
Expected: Pulsing arc reactor, subtle HUD scan line on scroll

- [ ] **Step 5: Commit**

```bash
git add src/index.css src/components/Hero3DCard.jsx src/App.jsx
git commit -m "feat: add Stark Industries visual enhancements (arc reactor pulse, HUD scan lines)"
```

---

### Task 12: Verify Light Mode & Polish

**Files:**
- Modify: Any files needing light mode fixes (discovered during verification)

**Interfaces:**
- Consumes: All previous tasks
- Produces: Fully functional light/dark theme toggle with no visual regressions

- [ ] **Step 1: Write the failing test**

```bash
# Verification checklist:
# - Toggle theme button in navbar works
# - localStorage persists theme
# - No flash of wrong theme on initial load
# - All sections look correct in light mode (Reactor White bg, Armor Graphite text, Armor Red accents)
# - All sections look correct in dark mode (Obsidian Black bg, Reactor White text, Arc Reactor Blue accents)
# - Contrast ratios meet WCAG AA
# - Mobile menu works in both themes
# - Form inputs readable in both themes
# - Scroll-to-top visible in both themes
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm dev`, test theme toggle, inspect all sections in both modes
Expected: Some light mode issues likely (current code assumes dark default)

- [ ] **Step 3: Fix light mode issues**

Systematically go through each component and ensure light mode colors are properly defined. Key fixes:
- Ensure `.dark` class selectors work with Tailwind v4's `dark:` variant
- Verify `bg-reactor-white dark:bg-armor-graphite` pattern used consistently
- Check text colors: `text-armor-graphite dark:text-reactor-white`
- Verify border colors work in both modes
- Test form inputs have sufficient contrast in light mode

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm dev`, full regression test in both themes
Expected: Polished experience in both light and dark modes

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: polish light/dark mode, fix contrast, verify theme toggle"
```

---

### Task 13: Build Verification & Final Review

**Files:**
- Verify: `dist/` output after build

**Interfaces:**
- Consumes: All previous tasks
- Produces: Production-ready build with theme intact

- [ ] **Step 1: Run production build**

```bash
pnpm build
```

- [ ] **Step 2: Verify build output**

Check `dist/index.html` and `dist/assets/*.css` for theme tokens
Expected: CSS custom properties present in built output

- [ ] **Step 3: Preview production build**

```bash
pnpm preview
```
Open preview URL, verify all sections render correctly

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: final build verification for Iron Man theme"
```

---

## Summary

This plan decomposes the Iron Man theme application into 13 focused tasks, each producing independently verifiable changes. The tasks progress from foundational (CSS tokens) through each major component, then add signature Stark Industries effects, and conclude with cross-theme verification and build validation. Total estimated scope: ~200-300 lines of CSS token definitions + systematic color class replacements across 10 component files.
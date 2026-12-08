# Design System — Verified

*Generated from repository inspection on 2026-12-07. All tokens, colors, and patterns verified from actual source code (`src/index.css`, component files, Tailwind config).*

---

## Color Palette

### Semantic Colors (Tailwind + Custom Usage)

| Role | Light Mode | Dark Mode | Usage |
|------|------------|-----------|-------|
| **Background Primary** | `white` | `zinc-950` | Page background, cards |
| **Background Secondary** | `zinc-50` | `zinc-900` | Section alternates, inputs |
| **Background Tertiary** | `zinc-100` | `zinc-800` | Chips, badges, hover states |
| **Text Primary** | `zinc-900` | `zinc-100` | Headings, body text |
| **Text Secondary** | `zinc-700` | `zinc-300` | Subheadings, labels |
| **Text Muted** | `zinc-600` / `zinc-500` | `zinc-400` / `zinc-500` | Descriptions, placeholders |
| **Border Subtle** | `zinc-200` | `zinc-700` | Card borders, dividers |
| **Border Default** | `zinc-300` | `zinc-600` | Input borders, stronger dividers |
| **Border Focus** | `violet-500` | `violet-500` | Input focus rings |

### Brand Colors (Gradient System)

**Primary Gradient**: `from-violet-600 via-purple-600 to-indigo-600`
- Used for: Gradient text (headlines), primary buttons, accent bars, hero elements

**Component-Specific Gradients**:
| Component | Gradient | Context |
|-----------|----------|---------|
| Hero headline | `violet-600 → purple-600 → indigo-600` | Gradient text clip |
| Primary buttons | `violet-600 → purple-600` | CTA buttons, CV preview |
| Download button | `emerald-600 → teal-600` | CV download |
| Contact form header | `violet-600 → purple-600` | "Get In Touch" gradient text |
| Footer name | `violet-400 → purple-400` | Gradient text clip |
| Achievement badge | `yellow-400 → orange-500` | Position badge |
| Education card top | `violet-600 → purple-600` | Top border accent |
| Experience timeline | `violet-500 → purple-500` | Vertical line |
| Skills cards hover | `violet-500` | Border highlight |
| Scroll-to-top | `violet-600 → purple-600` | Button background |

### State Colors

| State | Light | Dark | Usage |
|-------|-------|------|-------|
| **Success** | `emerald-600` / `green-500` | `emerald-400` / `green-400` | "Open to Work" badge, success toasts |
| **Warning** | `yellow-400` / `orange-500` | Same | Achievement position badges |
| **Error** | `red-500` | `red-500` | Form validation errors |
| **Info** | `violet-600` | `violet-400` | Links, focus states, icons |

---

## Typography

### Font Family

**Primary**: `"Turret Road", cursive` (Google Fonts)
- Weights: 400, 500, 700
- Defined in: `src/index.css:2,17`
- Applied to: `body` (global)

**Fallback**: System sans-serif (Tailwind default)

### Type Scale (Verified from Components)

| Element | Size Classes | Weight | Line Height | Color |
|---------|--------------|--------|-------------|-------|
| **Hero Headline** | `text-2xl sm:text-4xl lg:text-4xl xl:text-5xl` | `font-bold` | `leading-tight` | Gradient text |
| **Hero Subhead** | `text-lg sm:text-xl lg:text-2xl` | Normal | `leading-relaxed` | `zinc-600` / `zinc-400` |
| **Section Title** | `text-4xl sm:text-5xl` / `text-5xl` | `font-bold` | Normal | `zinc-900` / `zinc-100` |
| **Section Subtitle** | `text-lg` / `text-xl` | Normal | Normal | `zinc-600` / `zinc-400` |
| **Card Title** | `text-xl sm:text-2xl` | `font-bold` | Normal | `zinc-900` / `zinc-200` |
| **Card Subtitle** | `text-lg` | `font-semibold` | Normal | `violet-600` / `violet-400` |
| **Body Text** | `text-base` / `text-lg` | Normal | `leading-relaxed` | `zinc-700` / `zinc-300` |
| **Small Text** | `text-sm` | Normal/Medium | Normal | `zinc-500` / `zinc-400` |
| **Chip/Tag** | `text-sm` / `text-xs` | `font-medium` | Normal | Context-dependent |
| **Navbar Links** | `text-base` | `font-medium` | Normal | `zinc-700` / `zinc-300` |

### Gradient Text Pattern
```jsx
<span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
  Your Text
</span>
```

---

## Spacing & Layout

### Container Widths
| Breakpoint | Max Width | Class |
|------------|-----------|-------|
| Default | `max-w-2xl` (~672px) | Hero content |
| Standard | `max-w-5xl` (~1024px) | About, Experience, Skills, Education, Achievements |
| Wide | `max-w-7xl` (~1280px) | Projects, Footer |
| Contact | `max-w-4xl` (~896px) | Contact form |

### Section Padding
```css
/* Standard sections */
py-20 px-4 sm:px-6 lg:px-8

/* Contact section */
py-20 px-4 sm:px-6 lg:px-8
```

### Grid Systems
| Section | Grid Columns | Gap |
|---------|--------------|-----|
| About | `md:grid-cols-5` (2/3 split) | `gap-12` |
| Experience | Single column (timeline) | `pb-12` per item |
| Projects | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` | `gap-8` |
| Skills | Single column, stacked categories | `space-y-10` |
| Education | `md:grid-cols-2` | `gap-8` |
| Achievements | `grid-cols-1 lg:grid-cols-2 xl:grid-cols-3` | `gap-8` |

---

## Border Radius

| Size | Class | Usage |
|------|-------|-------|
| **None** | `rounded-none` | Rare |
| **Small** | `rounded` / `rounded-lg` | Inputs, buttons, chips |
| **Medium** | `rounded-xl` | Cards, form container |
| **Large** | `rounded-2xl` | Section cards, hero card, modals |
| **Full** | `rounded-full` | Avatars, pills, badges, scroll-to-top button |

---

## Shadows

| Level | Class | Usage |
|-------|-------|-------|
| **Subtle** | `shadow` / `shadow-lg` | Default cards |
| **Elevated** | `shadow-xl` / `shadow-2xl` | Hover states, hero card |
| **Colored** | `shadow-emerald-500/25` | Download button hover |
| **Inner** | Not used | — |

**Navbar**: Dynamic shadow via Framer Motion (`shadow-2xl` + backdrop blur)

---

## Transitions & Animations

### Global Transition (index.css)
```css
* {
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}
```

### Framer Motion Standards

**Page Load / Scroll Reveal**:
```jsx
initial={{ opacity: 0, y: 20-50 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6-0.8, ease: "easeOut" }}
```

**Staggered Children**:
```jsx
transition={{ delay: index * 0.05-0.1 }}
```

**Hover/Tap**:
```jsx
whileHover={{ scale: 1.02-1.1, y: -2 to -10 }}
whileTap={{ scale: 0.95-0.98 }}
```

**Spring Physics** (common):
```jsx
transition={{ type: "spring", stiffness: 300, damping: 20-30 }}
```

**AnimatePresence** (mount/unmount):
```jsx
<AnimatePresence mode="wait">
  {condition && (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    />
  )}
</AnimatePresence>
```

---

## Component Visual Patterns

### Card Pattern (Repeated Across Sections)
```jsx
<div className="
  bg-white dark:bg-zinc-900
  rounded-2xl
  p-6 sm:p-8
  shadow-lg
  border border-zinc-200 dark:border-zinc-700
  hover:shadow-xl hover:border-violet-200 dark:hover:border-violet-800
  transition-all duration-300
">
  {/* Content */}
  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-violet-500/5 group-hover:via-purple-500/0 group-hover:to-indigo-500/5 transition-all duration-500 pointer-events-none" />
</div>
```

### Chip/Tag Pattern
```jsx
<span className="
  px-3 py-1 text-sm font-medium
  bg-zinc-100 dark:bg-zinc-800
  text-zinc-800 dark:text-zinc-200
  border border-zinc-200 dark:border-zinc-800
  rounded-lg / rounded-full
  hover:border-violet-500 hover:text-violet-600
  transition
">
  Label
</span>
```

### Button Patterns

**Primary (Gradient)**:
```jsx
className="
  px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600
  hover:from-violet-700 hover:to-purple-700
  text-white font-semibold rounded-lg
  shadow-lg hover:shadow-xl transition-all duration-300
"
```

**Secondary (Outline)**:
```jsx
className="
  px-4 py-2 border border-zinc-300 dark:border-zinc-600
  text-zinc-700 dark:text-zinc-300
  rounded-lg hover:border-violet-600 hover:text-violet-600
  transition-all duration-200
"
```

**Icon Button** (Navbar theme toggle, sidebar):
```jsx
className="
  w-10 h-10 flex items-center justify-center
  rounded-lg bg-zinc-100 dark:bg-zinc-800
  hover:bg-zinc-200 dark:hover:bg-zinc-700
  border border-zinc-200 dark:border-zinc-700
  transition-all duration-300
"
whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
```

### Input Pattern (Contact Form)
```jsx
className={`
  w-full px-3 py-3 sm:px-4 sm:py-3 md:px-4 md:py-4
  text-sm sm:text-base
  bg-zinc-50 dark:bg-zinc-800
  border border-zinc-200 dark:border-zinc-600
  rounded-lg
  text-zinc-900 dark:text-white
  placeholder:text-zinc-500 dark:placeholder:text-zinc-400
  focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent
  transition-all duration-300
  touch-manipulation
`}
```

---

## Responsive Breakpoints (Custom + Tailwind)

| Token | Value | Source |
|-------|-------|--------|
| `mobile` | 480px | `index.css:7` (`--screen-mobile`) |
| `sm` | 640px | Tailwind default |
| `tablet` | 640px | `index.css:8` (`--screen-tablet`) |
| `md` | 768px | Tailwind default |
| `lg` | 1024px | Tailwind default / `index.css:9` |
| `laptop` | 1024px | `index.css:9` (`--screen-laptop`) |
| `xl` | 1280px | Tailwind default |
| `desktop` | 1280px | `index.css:10` (`--screen-desktop`) |
| `2xl` | 1536px | Tailwind default |

**Mobile-First Approach**: Base styles for mobile, `sm:`/`md:`/`lg:`/`xl:` for progressive enhancement.

---

## Dark Mode Implementation

**Strategy**: Class-based (`.dark` on `<html>`)

**Toggle Logic** (`App.jsx:26-43`):
```jsx
const [isDark, setIsDark] = useState(() => {
  if (typeof window === "undefined") return false;
  const storedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return storedTheme === "dark" || (!storedTheme && prefersDark);
});

useEffect(() => {
  if (isDark) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
}, [isDark]);
```

**Tailwind Variant** (`index.css:14`):
```css
@custom-variant dark (&:where(.dark, .dark *));
```

---

## Icon System

**Packages**: `react-icons` (multiple sub-packages) + `lucide-react`

**Icon Mapping** (Sidebar.jsx, Footer.jsx):
```js
const iconMap = {
  'FiGithub': FiGithub,
  'SlSocialLinkedin': SlSocialLinkedin,
  'FaXTwitter': FaXTwitter,
  'SiLeetcode': SiLeetcode,
  'FaEnvelope': FaEnvelope,
  'MdOutlineWidgets': MdOutlineWidgets,
};
```

**Sizes Used**:
- Navbar: `w-5 h-5` (20px)
- Sidebar desktop: `size={24}` (24px)
- Sidebar mobile: `size={24}` in `w-12 h-12` container
- Footer: `w-6 h-6` in `w-12 h-12` container
- Contact form labels: `text-sm sm:text-base` (~14-16px)
- Section headers: `text-2xl` ~ `text-3xl` (24-30px)

---

## Asset Guidelines (Current State vs Recommended)

### Current Assets (Verified)
| Asset | Dimensions | Format | Size | Issue |
|-------|------------|--------|------|-------|
| `myimage.png` | Unknown | PNG | 1.5 MB | Hero card — large |
| `aboutImg.png` | Unknown | PNG | 1.0 MB | About section — large |
| Project images | Unknown | PNG/WebP | 100 KB - 1.8 MB | Projects grid — large |
| `gdsc.jpeg` | Unknown | JPEG | 115 KB | Achievement — OK |
| Skill SVGs | Vector | SVG | < 4 KB | Unused — good |

### Recommended Optimizations
1. **Resize** hero/about images to display dimensions (max 800px width)
2. **Convert** PNG → WebP/AVIF (50-80% size reduction)
3. **Compress** with quality 75-85
4. **Add** `loading="lazy"` to below-fold images
5. **Consider** `srcset` for responsive images

---

## Accessibility Notes (Current Implementation)

| Feature | Status | Location |
|---------|--------|----------|
| Semantic HTML | ✅ | `section`, `nav`, `header`, `footer`, `main` implied |
| ARIA labels | ✅ Partial | Icon buttons, form inputs |
| Focus management | ✅ Partial | Focus rings on inputs/buttons |
| Color contrast | ⚠️ Unverified | Violet on zinc may need verification |
| Reduced motion | ❌ Not implemented | No `prefers-reduced-motion` handling |
| Keyboard nav | ✅ Partial | Anchor links, buttons focusable |
| Alt text | ✅ | Images have `alt` attributes |
| Form labels | ✅ | `<label>` with `htmlFor` / wrapping inputs |

---

## Unresolved Design Questions

1. **Design tokens file** — Should `index.css` `@theme` be extracted to a shared tokens file?
2. **Color contrast audit** — Required for WCAG compliance
3. **Reduced motion** — Should `prefers-reduced-motion` disable Framer Motion animations?
4. **Focus visible** — Should `:focus-visible` be used instead of `:focus`?
5. **Icon consistency** — Multiple icon packages; should standardize on one?
6. **Spacing scale** — Should custom spacing tokens be added to `@theme`?
7. **Component library** — Should repeated patterns (Card, Chip, Button) be extracted to shared components?
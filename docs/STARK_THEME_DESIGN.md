# Stark Industries Theme Redesign

## Design Intent
Transform the portfolio into a cohesive Stark Industries / Iron Man themed experience using the provided 4-color palette while maintaining professional polish.

## Color Palette

### Core Colors
| Name | Hex | Usage |
|------|-----|-------|
| Armor Red | #B5121B | Primary actions, alerts, errors, hover states |
| Stark Gold | #D6A84F | Accents, highlights, premium elements, focus rings |
| Obsidian Black | #080A0F | Dark mode background, primary text (dark) |
| Arc Reactor Cyan | #00D9FF | Primary accent (dark mode), links, tech highlights, glow effects |

### Extended Palette (Derived)

#### Dark Mode
- **Background**: `#080A0F` (Obsidian Black)
- **Surface**: `#0F1218` (elevated surfaces)
- **Surface Elevated**: `#141920` (cards, modals)
- **Border**: `#1E2530` (subtle borders)
- **Text Primary**: `#E8EBF0` (high contrast)
- **Text Secondary**: `#9AA4B2` (muted)
- **Text Muted**: `#6B7688` (placeholder, labels)
- **Accent Primary**: `#00D9FF` (Arc Reactor Cyan)
- **Accent Secondary**: `#D6A84F` (Stark Gold)
- **Accent Danger**: `#B5121B` (Armor Red)

#### Light Mode
- **Background**: `#FAFAFA` (warm off-white)
- **Surface**: `#FFFFFF` (cards, elevated)
- **Surface Elevated**: `#F0F2F5` (modals, dropdowns)
- **Border**: `#E0E4EB` (subtle borders)
- **Text Primary**: `#0F1218` (near black)
- **Text Secondary**: `#4A525C` (muted)
- **Text Muted**: `#7A8492` (placeholder, labels)
- **Accent Primary**: `#B5121B` (Armor Red)
- **Accent Secondary**: `#D6A84F` (Stark Gold)
- **Accent Tech**: `#00A8CC` (toned-down Cyan for light mode)

## Typography

### Font Stack
- **Display/Headings**: `Turret Road` (existing, kept per requirement)
- **Body/UI**: `Inter, system-ui, -apple-system, sans-serif` (new, for readability)
- **Mono/Code**: `JetBrains Mono, monospace` (technical feel)

### Type Scale
| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Display XL | 4.5rem / 72px | 700 | 1.1 |
| Display LG | 3.5rem / 56px | 700 | 1.15 |
| H1 | 2.5rem / 40px | 700 | 1.2 |
| H2 | 2rem / 32px | 600 | 1.25 |
| H3 | 1.5rem / 24px | 600 | 1.3 |
| Body LG | 1.125rem / 18px | 400 | 1.6 |
| Body | 1rem / 16px | 400 | 1.6 |
| Body SM | 0.875rem / 14px | 400 | 1.5 |
| Caption | 0.75rem / 12px | 500 | 1.4 |
| Button | 0.875rem / 14px | 600 | 1 |

## Spacing System
- Base unit: 4px
- Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

## Border Radius
- Small: 6px (buttons, badges)
- Medium: 10px (inputs, small cards)
- Large: 16px (cards, panels)
- XL: 24px (hero cards, modals)
- Full: 9999px (pills, avatars)

## Shadows (Dark Mode)
- **Subtle**: `0 1px 2px rgba(0, 0, 0, 0.3)`
- **Card**: `0 4px 12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 217, 255, 0.05)`
- **Elevated**: `0 12px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 217, 255, 0.08)`
- **Glow (Cyan)**: `0 0 24px rgba(0, 217, 255, 0.15), 0 0 48px rgba(0, 217, 255, 0.08)`
- **Glow (Gold)**: `0 0 24px rgba(214, 168, 79, 0.15), 0 0 48px rgba(214, 168, 79, 0.08)`
- **Glow (Red)**: `0 0 24px rgba(181, 18, 27, 0.15), 0 0 48px rgba(181, 18, 27, 0.08)`

## Component Patterns

### Buttons
- **Primary (Dark)**: Cyan bg, Obsidian text, hover: brighter cyan + cyan glow
- **Primary (Light)**: Armor Red bg, white text, hover: darker red + red glow
- **Secondary (Dark)**: Transparent, Cyan border/text, hover: cyan bg 10%
- **Secondary (Light)**: Transparent, Armor Red border/text, hover: red bg 10%
- **Ghost**: Text only, hover: surface bg
- **Danger**: Armor Red, white text

### Cards
- **Default**: Surface bg, border, subtle shadow
- **Hover**: Elevated shadow + accent border (cyan dark / red light)
- **Featured**: Gold accent border, subtle gold glow

### Inputs
- Surface bg, border, focus: accent border + subtle glow

### Navigation/Sidebar
- Fixed, semi-transparent backdrop blur
- Icons: muted → accent on hover
- Active: accent color + subtle indicator

## Motion Principles
- **Duration**: Fast (150ms) for feedback, Medium (250ms) for transitions, Slow (400ms) for entrances
- **Easing**: `cubic-bezier(0.2, 0.8, 0.2, 1)` (material-like)
- **No**: looping animations, bouncing, excessive parallax
- **Yes**: subtle hover/tap feedback, scroll reveals, meaningful transitions

## Implementation Scope

### Files to Modify
1. `src/index.css` - Complete theme system (CSS variables, utilities, base styles)
2. `src/components/HeroSection.jsx` - Hero redesign with Arc Reactor visual
3. `src/components/Sidebar.jsx` - New sidebar styling
4. `src/components/AboutSection.jsx` - About section redesign
5. `src/components/SkillsSection.jsx` - Skills with new card styles
6. `src/components/ExperienceSection.jsx` - Experience timeline redesign
7. `src/components/ProjectsSection.jsx` - Project cards redesign
8. `src/components/AchievementsSection.jsx` - Achievements redesign
9. `src/components/EducationSection.jsx` - Education redesign
10. `src/components/ContactSection.jsx` - Contact form redesign
11. `src/components/Footer.jsx` - Footer redesign
12. `src/components/CvBtn.jsx` - Button component update
13. `src/components/Hero3DCard.jsx` - Hero card with Arc Reactor theme
14. `src/components/ModalContext.jsx` - Modal styling
15. `src/main.jsx` - Theme initialization

### New Files (if needed)
- `src/components/ui/Button.jsx` - Reusable button component
- `src/components/ui/Card.jsx` - Reusable card component
- `src/hooks/useTheme.jsx` - Theme toggle hook

## Accessibility
- WCAG AA contrast in both modes
- Focus visible states with gold outline
- Reduced motion support
- Semantic HTML preserved
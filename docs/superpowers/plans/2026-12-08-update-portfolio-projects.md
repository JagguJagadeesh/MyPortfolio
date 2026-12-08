# Update Portfolio Projects Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the portfolio projects list — all projects use iframe previews of live sites (no images). Keep FocusMate, StayFinder, React Projects; remove My Portfolio, WeCare, Blogs App, IoT Solutions, YouTube Clone. Add Brain & Spine Centre, Noble Multi Speciality Hospital, Galacticos Media, Yodha Media, Sakhi Cafe at top. Each project only needs title, description, live view link (no git link).

**Architecture:** Modify the single data source (`src/data.js`) to have 8 projects total (5 new at top + 3 kept), all with `view` URLs and no `git` or `imgul`. Update `src/components/ProjectsSection.jsx` to always render iframe for every project (since all now use live site preview), remove git button, keep only Live button.

**Tech Stack:** React 18, Vite, Tailwind CSS, Framer Motion

**Spec:** This plan implements the user's directive from the conversation.

## Global Constraints

- Preserve existing visual theme, typography, colors, spacing, layout conventions
- Preserve animations and interactive behavior
- Preserve responsive behavior across desktop, tablet, mobile
- Follow existing component patterns in `ProjectsSection.jsx`
- Use pnpm for package management
- Run validation: `pnpm run lint`, `pnpm run build`

## Review Focus

| Input / Condition | Expected Behavior |
|-------------------|-------------------|
| All projects with `view` URL | Renders responsive iframe with aspect-ratio, sandbox, lazy loading |
| No `git` link in data | Only "Live" button appears (no "Code" button) |
| Kept projects (FocusMate, StayFinder, React Projects) | Now render as iframes instead of images |
| Removed projects | No longer appear in the grid or data array |
| Iframe src URLs | Load correctly in iframe (cross-origin allowed) |

---

### Task 1: Update project data in `src/data.js`

**Files:**
- Modify: `src/data.js`

**Interfaces:**
- Produces: `data` array with 8 projects total (5 new at top + 3 kept), each with `title`, `des`, `view` only (no `imgul`, no `git`)

- [ ] **Step 1: Implement new data array in `src/data.js`**
  - 5 new projects at top with their live URLs
  - 3 kept projects with their live URLs (updated from vercel/netlify URLs)
  - All entries: `title`, `des`, `view` only
- [ ] **Step 2: Verify data structure matches expected format**
- [ ] **Step 3: Commit**

```bash
git add src/data.js
git commit -m "feat(projects): update project list - all iframe previews, 8 projects total"
```

---

### Task 2: Update `src/components/ProjectsSection.jsx` for all-iframe rendering

**Files:**
- Modify: `src/components/ProjectsSection.jsx`

**Interfaces:**
- Consumes: `project.view` from data array (all projects)
- Produces: Renders `<iframe>` for every project, only "Live" button (no "Code" button)

- [ ] **Step 1: Implement iframe rendering for all projects in `src/components/ProjectsSection.jsx`**
  - Remove image logic entirely
  - Always render iframe with `src={project.view}`, `loading="lazy"`, `sandbox="allow-scripts allow-same-origin allow-forms allow-popups"`, responsive aspect-ratio (16/9)
  - Update overlay buttons: only show "Live" button linking to `project.view` (no "Code" button)
- [ ] **Step 2: Verify iframe renders correctly and responsively for all 8 projects**
- [ ] **Step 3: Commit**

```bash
git add src/components/ProjectsSection.jsx
git commit -m "feat(projects): all projects use iframe live-site preview, removed Code button"
```

---

### Task 3: Run validation and verify

**Files:**
- Test: run lint and build

- [ ] **Step 1: Run lint**
  ```bash
  pnpm run lint
  ```
  Expected: PASS (or only pre-existing warnings)

- [ ] **Step 2: Run build**
  ```bash
  pnpm run build
  ```
  Expected: PASS

- [ ] **Step 3: Manual verification** - check dev server renders correctly
- [ ] **Step 4: Commit any fixes if needed**
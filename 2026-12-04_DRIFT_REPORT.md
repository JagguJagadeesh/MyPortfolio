## README.md (Repository Root Blueprint)

No drift detected.

- Theme invariant (`localStorage` key `"theme"`, `dark` class on `<html>`) confirmed at `src/App.jsx:28-46`.
- Global side effects confirmed: window scroll listener (`App.jsx:54`), document mousedown listener (`App.jsx:69`), `document.documentElement.classList` mutation (`App.jsx:34,40,43`).
- `Contact.jsx` EmailJS submission confirmed at `Contact.jsx:48`; `react-toastify` toasts at `Contact.jsx:30,39`; `window.innerWidth` reads at `Contact.jsx:31,39,179,254,264`.
- `CvBtn.jsx` `window.open` confirmed at `CvBtn.jsx:16`; anchor download at `CvBtn.jsx:8-11`.
- `Footer.jsx` `new Date().getFullYear()` confirmed at `Footer.jsx:6`.
- `Sidebar.jsx` external links with `target="_blank"` confirmed at `Sidebar.jsx:34-44`.
- Overview sections (About, Skills, Projects, Achievements, Contact) confirmed rendered in `App.jsx`.
- Resume download and EmailJS contact form confirmed via `CvBtn` and `Contact`.

## src/README.md

No drift detected.

- `App` default export confirmed at `src/App.jsx:22`; `data` named export confirmed at `src/data.js:10`.
- Subdirectory link `./components/README.md` confirmed to exist.
- Theme invariant confirmed at `App.jsx:28-46`; scroll listener with cleanup confirmed at `App.jsx:48-56`.
- Side effects confirmed: `localStorage` read/write (`App.jsx:30,41,44`), `window.matchMedia` (`App.jsx:30`), window/document event listeners (`App.jsx:54,69`), `document.documentElement.classList` mutation (`App.jsx:34,40,43`).
- `main.jsx` mounts into `#root` via `createRoot` confirmed at `main.jsx:6-10`.
- Verification command `npm run build` confirmed in `package.json` scripts.

## src/components/README.md

No drift detected.

- All nine component exports confirmed at cited line numbers: `Achievements` (`Achivements.jsx:20`), `Contact` (`Contact.jsx:17`), `CvBtn` (`CvBtn.jsx:5`), `Footer` (`Footer.jsx:4`), `HeroImageCard` (`Hero3DCard.jsx:65`), `ModalContext` (`Hero3DCard.jsx:7`), `ProjectsSection` (`Projects.jsx:7`), `Sidebar` (`Sidebar.jsx:19`), `SimpleSkills` (`SkillsCarousel.jsx:22`).
- Contact zod validation confirmed at `Contact.jsx:11-15` (`user_name` ≥ 2, `user_email` email, `message` ≥ 15).
- Projects pagination confirmed at `Projects.jsx:8` (initial 4) and `Projects.jsx:15` (+6).
- `HeroImageCard` `ModalContext.isResumeOpen` read confirmed at `Hero3DCard.jsx:9`.
- Side effects confirmed: `emailjs.sendForm` (`Contact.jsx:48`), `react-toastify` toasts (`Contact.jsx:30,39`), `window.innerWidth` (`Contact.jsx:31,39,179,254,264`), `window.open` + anchor download (`CvBtn.jsx:16,8-11`), `new Date().getFullYear()` (`Footer.jsx:6`), external `target="_blank"` links (`Sidebar.jsx:34-44`).
- Verification command `npm run build` confirmed in `package.json` scripts.

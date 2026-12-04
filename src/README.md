# src

## Overview
Application entry point and shared data for the portfolio. Holds the React root (`main.jsx`), the top-level `App` component (`App.jsx`), global styles (`index.css`), and the project catalog (`data.js`).

## Interface
- `App` (`App.jsx:22`) — default export, root component with navbar, theme toggle, section routing by ID, and section composition.
- `data` (`data.js:10`) — named export, array of project objects with title, image, description, git, and view URLs.

Subdirectories:
- `./components/README.md` — UI component package (peanut contract).

## Invariants
- `App` initializes theme from `localStorage` or `prefers-color-scheme`, then mirrors it to `document.documentElement` and `localStorage` (`App.jsx:28-46`).
- `App` scroll listener updates `scrollY` and `showScrollTop` state and removes the listener on unmount (`App.jsx:48-56`).

## Side Effects
- `App.jsx`: reads/writes `localStorage`, reads `window.matchMedia`, attaches `window` and `document` event listeners, mutates `document.documentElement.classList`.
- `main.jsx`: mounts the React app into `#root` via `createRoot`.

## Verification
- Run: `npm run build`

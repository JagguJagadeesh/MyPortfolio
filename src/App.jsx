import { Suspense, lazy, useEffect, useState } from "react";

import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";

const Hero = lazy(() => import("./components/home/Hero.jsx"));
const StackStrip = lazy(() => import("./components/home/StackStrip.jsx"));
const About = lazy(() => import("./components/about/About.jsx"));
const Experience = lazy(() => import("./components/experience/Experience.jsx"));
const Projects = lazy(() => import("./components/projects/Projects.jsx"));
const Skills = lazy(() => import("./components/skills/Skills.jsx"));
const Contact = lazy(() => import("./components/contact/Contact.jsx"));

export default function App() {
  // Theme is persisted under the "theme" key and applied as a class on <html>.
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return true;
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return storedTheme ? storedTheme === "dark" : prefersDark;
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

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
      >
        Skip to content
      </a>

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
          <Hero />
          <StackStrip />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

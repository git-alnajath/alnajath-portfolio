"use client";

import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/content";
import Cursor from "@/components/layout/Cursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/ui/CommandPalette";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Studio from "@/components/studio/Studio";
import { useExperiences } from "@/hooks/useExperiences";

export default function Site() {
  const { experiences, apply } = useExperiences();
  const [activeNav, setActiveNav] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Scroll progress + active section (DOM writes only — no React re-render per frame)
  useEffect(() => {
    let raf = 0;
    const bar = progressRef.current;
    const update = () => {
      raf = 0;
      const s = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) {
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, s / max) : 0})`;
      }
      setScrolled(s > 24);

      const probe = s + window.innerHeight * 0.34;
      let cur = "hero";
      for (const id of ["hero", ...NAV]) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + s;
        if (probe >= top) cur = id;
      }
      setActiveNav(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Command palette shortcut (⌘K / Ctrl+K)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-ivory">
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div
        ref={progressRef}
        className="scroll-progress"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      <Navbar
        activeNav={activeNav}
        scrolled={scrolled}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <main>
        <Hero />
        <div className="section-rule" />
        <About experiences={experiences} />
        <div className="section-rule" />
        <Experience experiences={experiences} />
        <div className="section-rule" />
        <Projects />
        <div className="section-rule" />
        <Skills />
        <div className="section-rule" />
        <Contact />
      </main>

      <Footer />

      <Studio experiences={experiences} onSaved={apply} />
    </div>
  );
}

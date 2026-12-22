"use client";

import { useEffect, useState } from "react";
import { NAV, CONTACT_LINKS } from "@/data/content";
import { useScrollTo } from "@/hooks/useScrollTo";
import { useClock } from "@/hooks/useClock";
import Magnetic from "@/components/ui/Magnetic";
import { ArrowUpRight, Command } from "@/components/ui/Icons";

interface NavbarProps {
  activeNav: string;
  scrolled: boolean;
  onOpenPalette: () => void;
}

export default function Navbar({
  activeNav,
  scrolled,
  onOpenPalette,
}: NavbarProps) {
  const scrollTo = useScrollTo();
  const time = useClock();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = (id: string) => {
    setMenuOpen(false);
    scrollTo(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <div className="container-x">
          <div
            className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-colors duration-300 ${
              scrolled
                ? "border-line-strong bg-ink/90"
                : "border-line bg-ink/70"
            }`}
          >
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center gap-2.5"
              aria-label="Al Najath — back to top"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border border-acid/40 bg-acid/10 font-serif text-lg italic text-acid transition-colors group-hover:bg-acid group-hover:text-ink">
                A
              </span>
              <span className="font-display text-[17px] font-bold tracking-tight">
                Al Najath<span className="text-acid">.</span>
              </span>
            </button>

            <nav className="hidden items-center gap-1 md:flex">
              {NAV.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => goTo(id)}
                  className={`rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                    activeNav === id
                      ? "bg-ivory text-ink"
                      : "text-muted hover:bg-white/5 hover:text-ivory"
                  }`}
                >
                  {id}
                </button>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <span className="hidden font-mono text-[10px] tracking-[0.12em] text-dim lg:block">
                {time} IST
              </span>
              <button
                type="button"
                onClick={onOpenPalette}
                className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-acid/60 hover:text-acid"
                aria-label="Open command menu"
              >
                <Command size={14} />
              </button>
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={() => goTo("contact")}
                  className="btn btn-primary btn-sm"
                >
                  Let&apos;s talk
                  <ArrowUpRight size={13} />
                </button>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={`h-px w-5 bg-ivory transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-5 bg-ivory transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 md:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/96 backdrop-blur-2xl transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`relative flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-28 transition-all duration-500 ${
            menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="flex flex-col">
            {NAV.map((id, i) => (
              <button
                key={id}
                type="button"
                onClick={() => goTo(id)}
                className="group flex items-baseline justify-between border-b border-line py-4 text-left"
              >
                <span className="font-display text-4xl font-bold tracking-tight text-ivory transition-colors group-hover:text-acid">
                  {id}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                  0{i + 1}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              {time} IST · Chennai, IN
            </span>
            {CONTACT_LINKS.map((l) => (
              <a
                key={l.id}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-center justify-between border-b border-line py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ivory"
                onClick={() => setMenuOpen(false)}
              >
                {l.sub}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

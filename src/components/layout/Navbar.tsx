import { useEffect, useState } from "react";
import { NAV, CONTACT_LINKS } from "../../data/content";
import { useScrollTo } from "../../hooks/useScrollTo";
import { ArrowUpRight, Command } from "../ui/Icons";

interface NavbarProps {
  activeNav: string;
  scrolled: boolean;
  onOpenPalette: () => void;
}

export default function Navbar({ activeNav, scrolled, onOpenPalette }: NavbarProps) {
  const scrollTo = useScrollTo();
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
      <nav
        id="navbar"
        className={`nav-shell fixed inset-x-0 top-0 z-50 ${scrolled ? "is-scrolled" : ""}`}
      >
        <div
          className={`container-x flex items-center justify-between transition-all duration-500 ${
            scrolled ? "py-3.5" : "py-6"
          }`}
        >
          <button
            type="button"
            className="brand"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Al Najath — back to top"
          >
            Al Najath<span className="brand-dot">.</span>
          </button>

          <div className="nav-pill hidden md:flex">
            {NAV.map((id) => (
              <button
                key={id}
                type="button"
                className={`nav-link ${activeNav === id ? "is-active" : ""}`}
                onClick={() => goTo(id)}
              >
                {id}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenPalette}
              aria-label="Open command menu"
            >
              <Command size={13} />
              <span>K</span>
            </button>
            <button type="button" className="nav-cta" onClick={() => goTo("contact")}>
              Let&apos;s talk
              <ArrowUpRight size={13} />
            </button>
          </div>

          <button
            type="button"
            className={`burger md:hidden ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu md:hidden ${menuOpen ? "is-open" : ""}`}>
        <div className="flex flex-col">
          {NAV.map((id, i) => (
            <button
              key={id}
              type="button"
              className={`mobile-link ${activeNav === id ? "is-active" : ""}`}
              onClick={() => goTo(id)}
            >
              <span>0{i + 1}</span>
              {id}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 pt-8">
          {CONTACT_LINKS.map((l) => (
            <a
              key={l.id}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase text-muted hover:text-ivory transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.sub}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

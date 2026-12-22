"use client";

import { useClock } from "@/hooks/useClock";
import { ArrowUp } from "@/components/ui/Icons";

export default function Footer() {
  const time = useClock();

  return (
    <footer className="border-t border-line">
      <div className="container-x py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-display text-3xl font-bold tracking-tight">
              Al Najath<span className="text-acid">.</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Frontend developer building production-grade e-commerce
              interfaces with intent.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
            <div>
              Built with
              <div className="mt-1.5 text-ivory">Next.js + Tailwind</div>
            </div>
            <div>
              Local time
              <div className="mt-1.5 tabular-nums text-ivory">{time} IST</div>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center gap-2 text-muted transition-colors hover:text-acid"
            >
              Back to top
              <ArrowUp
                size={12}
                className="transition-transform group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
          <span>© {new Date().getFullYear()} Al Najath J</span>
          <span>Designed &amp; built in Chennai</span>
        </div>
      </div>
    </footer>
  );
}

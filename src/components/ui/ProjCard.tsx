"use client";

import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight } from "./Icons";
import type { Project } from "@/data/content";

interface ProjCardProps {
  p: Project;
  featured?: boolean;
}

export default function ProjCard({ p, featured = false }: ProjCardProps) {
  if (featured) {
    return (
      <article
        data-cursor="view"
        className="group relative grid overflow-hidden rounded-[28px] border border-line bg-white/[0.025] transition-colors duration-500 hover:border-acid/35 lg:grid-cols-2"
      >
        <div className="relative order-2 min-h-[280px] overflow-hidden border-t border-line lg:order-1 lg:min-h-[420px] lg:border-r lg:border-t-0">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.05]">
            <ProjectVisual kind={p.kind} />
          </div>
        </div>

        <div className="order-1 flex flex-col justify-between gap-8 p-7 md:p-10 lg:order-2">
          <div>
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
              <span className="text-acid">Featured · {p.num}</span>
              <span className="text-dim">{p.category}</span>
            </div>

            <h3 className="mt-6 font-display text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.02] tracking-[-0.03em] text-ivory">
              {p.name}
            </h3>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
              {p.desc}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors group-hover:border-acid/25 group-hover:text-ivory"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-muted transition-all duration-500 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
              <ArrowUpRight size={14} />
            </span>
            Case study
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      data-cursor="view"
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white/[0.02] transition-colors duration-500 hover:border-acid/35"
    >
      <div className="relative h-52 overflow-hidden border-b border-line">
        <div className="absolute inset-0 scale-[0.84] transition-transform duration-700 ease-out group-hover:scale-[0.9]">
          <ProjectVisual kind={p.kind} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
          <span>{p.num}</span>
          <span>{p.category}</span>
        </div>

        <h3 className="mt-4 font-display text-xl font-bold leading-tight tracking-tight text-ivory">
          {p.name}
        </h3>
        <p className="mt-2.5 flex-1 text-[12.5px] leading-relaxed text-muted">
          {p.desc}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-dim transition-colors group-hover:text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

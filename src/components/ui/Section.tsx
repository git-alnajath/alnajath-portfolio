"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

interface SectionProps {
  id: string;
  num: string;
  kicker: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Section({
  id,
  num,
  kicker,
  title,
  children,
  className = "",
}: SectionProps) {
  const [headRef, headVisible] = useReveal(0.2);

  return (
    <section id={id} className={`section-shell ${className}`}>
      <div className="container-x">
        <div
          ref={headRef}
          className={`section-head mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16 ${
            headVisible ? "is-visible" : ""
          }`}
        >
          <div>
            <div className="eyebrow">
              {num} / {kicker}
            </div>
            <div className="section-title-mask">
              <h2 className="section-title section-title-inner max-w-4xl">
                {title}
              </h2>
            </div>
          </div>
          <span className="section-num font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
            {num} — {kicker}
          </span>
        </div>
        {children}
      </div>
    </section>
  );
}

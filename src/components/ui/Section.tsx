import type { ReactNode } from "react";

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
  return (
    <section id={id} className={`section-shell ${className}`}>
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <div>
            <div className="eyebrow">
              {num} / {kicker}
            </div>
            <h2 className="section-title mt-6 max-w-4xl">{title}</h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
            {num} — {kicker}
          </span>
        </div>
        {children}
      </div>
    </section>
  );
}

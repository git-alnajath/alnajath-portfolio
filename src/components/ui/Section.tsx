import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id: string;
  num: string;
  kicker: string;
  title: ReactNode;
  children: ReactNode;
}

export default function Section({ id, num, kicker, title, children }: SectionProps) {
  return (
    <section id={id} className="section-pad relative">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-18" threshold={0.2}>
          <div className="mb-6 flex items-center gap-4">
            <span className="eyebrow">
              {num} — {kicker}
            </span>
            <span className="h-px flex-1 bg-line" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-dim">/ 05</span>
          </div>
          <h2 className="section-title max-w-3xl text-ivory">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

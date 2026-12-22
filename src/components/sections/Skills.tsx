"use client";

import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { trackSpotlight } from "@/lib/spotlight";
import { SKILL_GROUPS } from "@/data/content";

export default function Skills() {
  return (
    <Section
      id="skills"
      num="04"
      kicker="Toolkit"
      title={
        <>
          A sharp toolkit for <em>modern</em> interfaces.
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={i * 90} className="h-full">
            <div
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white/[0.02] p-6 transition-colors duration-500 hover:border-acid/35 hover:bg-white/[0.04]"
              onMouseMove={trackSpotlight}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-dim">
                  0{i + 1}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-acid/70 transition-transform duration-500 group-hover:scale-150" />
              </div>

              <h3 className="mt-8 font-display text-2xl font-bold tracking-tight text-ivory">
                {g.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                {g.copy}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {g.skills.map((name) => (
                  <span
                    key={name}
                    className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors duration-300 group-hover:border-acid/25 group-hover:text-ivory"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

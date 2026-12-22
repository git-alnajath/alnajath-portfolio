"use client";

import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { MapPin } from "@/components/ui/Icons";
import { trackSpotlight } from "@/lib/spotlight";
import {
  companyMark,
  formatDuration,
  formatRange,
  type Experience as ExperienceItem,
} from "@/lib/experience";

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <Section
      id="experience"
      num="02"
      kicker="Experience"
      title={
        <>
          Shipping real products to <em>production</em>.
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {experiences.map((exp, index) => {
          const current = exp.end === null;
          return (
            <Reveal key={exp.id || index} delay={index * 90}>
              <article
                className="group relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-white/[0.045] to-white/[0.01] p-6 transition-colors duration-500 hover:border-acid/35 md:p-8"
                onMouseMove={trackSpotlight}
              >
                <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-acid/[0.06] blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-acid/25 bg-acid/[0.07] font-mono text-[11px] tracking-[0.08em] text-acid">
                      {companyMark(exp.company)}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-ivory md:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{exp.company}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em]">
                        <span
                          className={
                            current
                              ? "flex items-center gap-2 text-acid"
                              : "text-dim"
                          }
                        >
                          {current && <span className="status-dot" />}
                          {formatRange(exp)}
                        </span>
                        <span className="text-dim">{formatDuration(exp)}</span>
                        {exp.location && (
                          <span className="flex items-center gap-1.5 text-dim">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim md:pt-1">
                    0{index + 1}
                  </span>
                </div>

                {exp.bullets.length > 0 && (
                  <ul className="relative mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-7 md:grid-cols-2">
                    {exp.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-3 bg-ink-2/80 p-4 transition-colors duration-300 hover:bg-surface ${
                          i === exp.bullets.length - 1 && exp.bullets.length % 2 === 1
                            ? "md:col-span-2"
                            : ""
                        }`}
                      >
                        <span className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-acid/70">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[13px] leading-relaxed text-muted">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

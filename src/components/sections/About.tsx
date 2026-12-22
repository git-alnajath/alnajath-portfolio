"use client";

import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import StatCard from "@/components/ui/StatCard";
import TiltCard from "@/components/ui/TiltCard";
import { STATS } from "@/data/content";
import {
  totalExperienceMonths,
  type Experience,
} from "@/lib/experience";

interface AboutProps {
  experiences: Experience[];
}

const PRINCIPLES = [
  {
    num: "01",
    title: "Interface systems",
    copy: "Reusable components, clear states and layouts that hold up across every screen.",
  },
  {
    num: "02",
    title: "Performance first",
    copy: "SSR, SSG and lean client bundles — speed is part of the design.",
  },
  {
    num: "03",
    title: "Detail obsessed",
    copy: "Spacing, motion and edge cases are treated as product features, not polish.",
  },
];

export default function About({ experiences }: AboutProps) {
  const current = experiences.find((e) => e.end === null) ?? experiences[0];
  const currentRole = current?.role || "Software Engineer Trainee";
  const currentCompany = current?.company || "TetraDtech Solutions";

  const months = totalExperienceMonths(experiences);
  const stats = STATS.map((s) => {
    if (s.label !== "production experience") return s;
    if (months >= 12) {
      return {
        ...s,
        num: Number((months / 12).toFixed(1)),
        suffix: "y",
        decimal: true,
        count: true,
      };
    }
    return {
      ...s,
      num: Math.max(months, 0),
      suffix: "m",
      decimal: false,
      count: true,
    };
  });

  return (
    <Section
      id="about"
      num="01"
      kicker="About"
      title={
        <>
          Interfaces with <em>intent</em>, not decoration.
        </>
      }
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="max-w-2xl font-serif text-[clamp(26px,3.2vw,42px)] leading-[1.18] tracking-[-0.01em] text-ivory">
              I&apos;m Al Najath — a frontend developer in Chennai building
              production e-commerce experiences that feel fast, clear and
              considered.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 grid gap-5 text-[15px] leading-loose text-muted sm:grid-cols-2">
              <p>
                I currently work as a {currentRole} at{" "}
                <span className="text-ivory">{currentCompany}</span>, where I own
                the frontend architecture of a production-grade storefront — from
                product discovery and cart flows to checkout, returns and
                account dashboards.
              </p>
              <p>
                I care about the parts users feel but rarely notice: loading
                states, responsive rhythm, accessible controls and interfaces
                that stay coherent as they grow.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <div
                  key={p.num}
                  className="group bg-ink p-5 transition-colors hover:bg-surface"
                >
                  <span className="font-mono text-[9px] tracking-[0.2em] text-acid">
                    {p.num}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-ivory">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {p.copy}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="h-px w-10 bg-line-strong" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                Al Najath J — Chennai, India
              </span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={120}>
            <TiltCard className="rounded-3xl">
              <div className="overflow-hidden rounded-3xl border border-line bg-surface">
                <div className="about-visual relative h-56 overflow-hidden border-b border-line">
                  <div className="about-orb" />
                  <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_20%,rgba(216,255,79,0.08)_45%,transparent_70%)]" />
                  <div className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.2em] text-ivory/70">
                    Signal / 01
                  </div>
                  <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-ivory/70">
                    13.0827° N / 80.2707° E
                  </div>
                  <div className="absolute right-4 top-4 rounded-full border border-acid/30 bg-ink/50 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-acid backdrop-blur">
                    Live
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-px bg-line">
                  {stats.map((s, i) => (
                    <div key={i} className="bg-ink-2">
                      <StatCard stat={s} />
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

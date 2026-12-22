"use client";

import WebGLScene from "./WebGLScene";
import Marquee from "@/components/ui/Marquee";
import Magnetic from "@/components/ui/Magnetic";
import { ArrowDown, ArrowUpRight } from "@/components/ui/Icons";
import { TECH } from "@/data/content";
import { useClock } from "@/hooks/useClock";
import { useScrollTo } from "@/hooks/useScrollTo";

export default function Hero() {
  const time = useClock();
  const scrollTo = useScrollTo();

  return (
    <section id="hero" className="relative overflow-hidden">
      <WebGLScene />

      <div className="container-x relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-28 md:pt-32">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3 rounded-full border border-acid/25 bg-acid/[0.06] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
            <span className="status-dot" />
            Open to opportunities
          </div>
          <div className="hidden text-right font-mono text-[10px] leading-relaxed tracking-[0.18em] text-dim md:block">
            CHENNAI, IN / {time} IST
            <br />
            13.0827° N · 80.2707° E
          </div>
        </div>

        <div className="py-10 md:py-14">
          <div className="eyebrow mb-6">
            Frontend developer / E-commerce systems
          </div>

          <h1 className="hero-title font-display font-extrabold uppercase">
            <span className="hero-line">
              <span>Al Najath</span>
            </span>
            <span className="hero-line hero-line-2">
              <span className="flex items-baseline gap-5">
                <span>J</span>
                <span className="text-acid">.</span>
                <span className="hidden font-mono text-[10px] font-normal uppercase tracking-[0.22em] text-dim md:inline">
                  Portfolio / 2026
                </span>
              </span>
            </span>
          </h1>

          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="max-w-xl text-[15px] leading-loose text-muted md:col-span-7">
              I build{" "}
              <span className="text-ivory">
                production-grade e-commerce interfaces
              </span>{" "}
              with React.js, Next.js, TypeScript and Tailwind CSS — from product
              listing and cart flows to checkout, returns and account
              dashboards.
            </p>

            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="btn btn-primary"
                >
                  View selected work
                  <ArrowUpRight size={14} />
                </button>
              </Magnetic>
              <Magnetic strength={0.14}>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="btn btn-ghost"
                >
                  Get in touch
                </button>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
              Focus
            </div>
            <div className="mt-2 text-sm text-ivory">
              E-commerce &amp; UI systems
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
              Stack
            </div>
            <div className="mt-2 text-sm text-ivory">
              React · Next.js · TypeScript · Tailwind
            </div>
          </div>
          <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
              Scroll to explore
            </span>
            <ArrowDown size={14} className="text-acid" />
          </div>
        </div>
      </div>

      <div className="relative z-10 border-y border-line bg-ink/50">
        <Marquee items={TECH} speed={38} />
      </div>
    </section>
  );
}

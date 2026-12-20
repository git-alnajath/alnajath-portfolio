import type { CSSProperties } from "react";
import GridCanvas from "../ui/GridCanvas";
import HeroName from "../ui/HeroName";
import Typewriter from "../ui/Typewriter";
import Marquee from "../ui/Marquee";
import { ArrowUpRight } from "../ui/Icons";
import { useScrollTo } from "../../hooks/useScrollTo";
import { useClock } from "../../hooks/useClock";
import { TECH } from "../../data/content";

export default function Hero() {
  const scrollTo = useScrollTo();
  const time = useClock();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <GridCanvas />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero-scroll-line" />
      </div>

      <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-14 pt-32 md:pt-36">
        <div
          className="enter mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-14"
          style={{ animationDelay: "60ms" }}
        >
          <span className="status-pill">
            <span className="status-dot" />
            Open to opportunities
          </span>
          <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:flex">
            <span>Chennai, IN</span>
            <span className="text-dim">/</span>
            <span className="tabular-nums text-ivory/80">{time} IST</span>
          </span>
        </div>

        <HeroName />

        <div className="mt-9 grid gap-10 md:mt-12 lg:grid-cols-12 lg:items-end">
          <div className="enter lg:col-span-7" style={{ animationDelay: "880ms" }}>
            <Typewriter />
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted md:text-[17px]">
              Frontend developer specializing in{" "}
              <span className="font-medium text-ivory">React.js &amp; Next.js</span>{" "}
              — crafting production-grade e-commerce experiences with TypeScript,
              Tailwind CSS, and Redux.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo("projects")}
              >
                View selected work
                <ArrowUpRight className="btn-arrow" size={15} />
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => scrollTo("contact")}
              >
                Get in touch
              </button>
            </div>
          </div>

          <div
            className="enter lg:col-span-5 lg:justify-self-end"
            style={{ animationDelay: "1080ms" } as CSSProperties}
          >
            <div className="hero-meta">
              <div className="hero-meta-row">
                <span className="hero-meta-k">Focus</span>
                <span className="hero-meta-v">E-commerce &amp; UI systems</span>
              </div>
              <div className="hero-meta-row">
                <span className="hero-meta-k">Stack</span>
                <span className="hero-meta-v">React · Next.js · TypeScript</span>
              </div>
              <div className="hero-meta-row">
                <span className="hero-meta-k">Currently</span>
                <span className="hero-meta-v">Software Engineer Trainee</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <Marquee items={TECH} />
      </div>
    </section>
  );
}

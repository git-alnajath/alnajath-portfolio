import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import StatCard from "../ui/StatCard";
import { STATS } from "../../data/content";
import { totalExperienceMonths, type Experience } from "../../lib/experience";

interface AboutProps {
  experiences: Experience[];
}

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
          A developer with an eye for <em>detail</em>.
        </>
      }
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <Reveal>
            <p className="about-lead">
              I&apos;m a{" "}
              <strong className="font-semibold text-ivory">Frontend Developer</strong>{" "}
              working as a {currentRole} at{" "}
              <strong className="font-semibold text-ivory">{currentCompany}</strong>{" "}
              in Chennai. I hold a Master&apos;s in Computer Applications from
              B.S. Abdur Rahman Crescent Institute.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-2xl text-[15px] leading-loose text-muted">
              I independently own the frontend architecture of a production-grade
              e-commerce platform — from UI design and REST API integration to
              Redux state management and responsive layouts.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="max-w-2xl text-[15px] leading-loose text-muted">
              I love solving real-world problems through clean, performant code.
              When I&apos;m not building UIs, I&apos;m studying how platforms like{" "}
              <strong className="font-medium text-ivory/90">
                Flipkart, Amazon, and Myntra
              </strong>{" "}
              architect their frontends.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-2 flex items-center gap-4">
              <span className="h-px w-10 bg-line-strong" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                Al Najath J — Chennai, India
              </span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 90} className="h-full">
              <StatCard stat={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

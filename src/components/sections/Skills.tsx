import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { trackSpotlight } from "../../lib/spotlight";
import { SKILL_GROUPS } from "../../data/content";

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
            <div className="skill-card spotlight" onMouseMove={trackSpotlight}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-dim">
                  0{i + 1}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>
              <div className="skill-title">{g.title}</div>
              <div className="skill-tags">
                {g.skills.map(([name]) => (
                  <span key={String(name)} className="skill-tag">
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

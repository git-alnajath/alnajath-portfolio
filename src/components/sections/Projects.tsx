import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ProjCard from "@/components/ui/ProjCard";
import { ArrowUpRight } from "@/components/ui/Icons";
import { PROJECTS, GITHUB_URL } from "@/data/content";

export default function Projects() {
  const [featured, ...rest] = PROJECTS;

  return (
    <Section
      id="projects"
      num="03"
      kicker="Selected Work"
      title={
        <>
          Things I&apos;ve built with <em>intent</em>.
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <Reveal>
          <ProjCard p={featured} featured />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.num} delay={i * 100} className="h-full">
              <ProjCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={160} className="mt-10 flex justify-center">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost"
        >
          More on GitHub
          <ArrowUpRight size={14} />
        </a>
      </Reveal>
    </Section>
  );
}

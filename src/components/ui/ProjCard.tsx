import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight } from "./Icons";
import { trackSpotlight } from "../../lib/spotlight";
import type { Project } from "../../data/content";

interface ProjCardProps {
  p: Project;
  featured?: boolean;
}

export default function ProjCard({ p, featured = false }: ProjCardProps) {
  return (
    <article
      className={`proj-card spotlight ${featured ? "proj-card--featured" : ""}`}
      onMouseMove={trackSpotlight}
      data-cursor="view"
    >
      <div className="proj-visual">
        <div className="proj-visual-inner">
          <ProjectVisual kind={p.kind} />
        </div>
        {featured && (
          <>
            <span className="proj-num">{p.num}</span>
            <span className="proj-cat">{p.category}</span>
          </>
        )}
        <span className="proj-arrow">
          <ArrowUpRight size={17} />
        </span>
      </div>

      <div className="proj-body">
        {featured ? (
          <span className="proj-eyebrow">Featured project</span>
        ) : (
          <div className="proj-meta">
            <span>{p.num}</span>
            <span>{p.category}</span>
          </div>
        )}
        <h3 className="proj-title">{p.name}</h3>
        <p className="proj-desc">{p.desc}</p>
        <div className="proj-tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

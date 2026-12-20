import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { MapPin } from "../ui/Icons";
import { trackSpotlight } from "../../lib/spotlight";
import {
  companyMark,
  formatDuration,
  formatRange,
  type Experience,
} from "../../lib/experience";

interface ExperienceProps {
  experiences: Experience[];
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
      <div className="exp-stack">
        {experiences.map((exp, index) => {
          const current = exp.end === null;
          return (
            <Reveal key={exp.id || index} delay={index * 90}>
              <article className="exp-card spotlight" onMouseMove={trackSpotlight}>
                <div className="exp-head">
                  <div className="exp-title-wrap">
                    <span className="exp-logo" aria-hidden="true">
                      {companyMark(exp.company)}
                    </span>
                    <div>
                      <div className="exp-role">{exp.role}</div>
                      <div className="exp-company">{exp.company}</div>
                    </div>
                  </div>

                  <div className="exp-meta">
                    <span className={`exp-date ${current ? "" : "is-past"}`}>
                      {current && <span className="status-dot" />}
                      {formatRange(exp)}
                    </span>
                    <div className="exp-meta-sub">
                      <span className="exp-duration">{formatDuration(exp)}</span>
                      {exp.location && (
                        <span className="exp-loc">
                          <MapPin size={13} />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {exp.bullets.length > 0 && (
                  <>
                    <div className="exp-divider" />
                    <ul className="exp-list">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="exp-item">
                          <span className="exp-idx">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="exp-text">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

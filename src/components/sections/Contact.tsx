import { useState } from "react";
import type { ReactNode } from "react";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import {
  ArrowUpRight,
  Check,
  Copy,
  GitHub,
  LinkedIn,
  Mail,
  MapPin,
} from "../ui/Icons";
import { CONTACT_LINKS } from "../../data/content";
import type { ContactId } from "../../data/content";
import { useClock } from "../../hooks/useClock";
import { trackSpotlight } from "../../lib/spotlight";

const ICONS: Record<ContactId, ReactNode> = {
  mail: <Mail size={16} />,
  linkedin: <LinkedIn size={16} />,
  github: <GitHub size={16} />,
};

const EMAIL = "alnajath1@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useClock();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Section
      id="contact"
      num="05"
      kicker="Contact"
      title={
        <>
          Have an idea? Let&apos;s make it <em>unforgettable</em>.
        </>
      }
    >
      <Reveal>
        <div className="contact-shell spotlight" onMouseMove={trackSpotlight}>
          <div className="contact-glow" aria-hidden="true" />

          <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col items-start lg:col-span-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                Say hello
              </span>
              <p className="mt-5 max-w-lg text-[15px] leading-loose text-muted">
                I&apos;m open to frontend developer roles, freelance projects,
                and collaborations. Whether it&apos;s a full-scale e-commerce
                platform or a side project — let&apos;s talk.
              </p>

              <a href={`mailto:${EMAIL}`} className="contact-email mt-9">
                {EMAIL}
                <ArrowUpRight size={30} />
              </a>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button type="button" className="copy-btn" onClick={copyEmail}>
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? "Copied to clipboard" : "Copy email"}
                </button>
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span className="status-dot" />
                  Open to opportunities
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:col-span-5">
              <div>
                {CONTACT_LINKS.map((l) => (
                  <a
                    key={l.id}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                    className="contact-row group"
                  >
                    <span className="contact-row-icon">{ICONS[l.id]}</span>
                    <span className="flex flex-col gap-0.5">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                        {l.sub}
                      </span>
                      <span className="text-sm text-ivory/85 transition-colors group-hover:text-ivory break-all">
                        {l.label}
                      </span>
                    </span>
                    <ArrowUpRight className="contact-row-arrow" size={16} />
                  </a>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-5">
                <div>
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                    Location
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-ivory/85">
                    <MapPin size={13} className="text-accent" />
                    Chennai, India
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                    Local time
                  </div>
                  <div className="text-sm tabular-nums text-ivory/85">
                    {time} <span className="text-dim">IST</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

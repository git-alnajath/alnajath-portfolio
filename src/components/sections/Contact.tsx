"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import {
  ArrowUpRight,
  Check,
  Copy,
  GitHub,
  LinkedIn,
  Mail,
  MapPin,
} from "@/components/ui/Icons";
import { CONTACT_LINKS } from "@/data/content";
import type { ContactId } from "@/data/content";
import { useClock } from "@/hooks/useClock";
import { trackSpotlight } from "@/lib/spotlight";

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
        <div
          className="relative overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-7 md:p-10"
          onMouseMove={trackSpotlight}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-acid/[0.09] blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-cyan/[0.07] blur-[90px]"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col items-start lg:col-span-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                Say hello
              </span>
              <p className="mt-5 max-w-lg text-[15px] leading-loose text-muted">
                I&apos;m open to frontend developer roles, freelance projects,
                and collaborations. Whether it&apos;s a full-scale e-commerce
                platform or a side project — let&apos;s talk.
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="group mt-9 inline-flex items-baseline gap-3 font-serif text-[clamp(26px,4.4vw,50px)] leading-none tracking-[-0.01em] text-ivory transition-colors hover:text-acid"
              >
                {EMAIL}
                <ArrowUpRight
                  size={26}
                  className="shrink-0 text-acid transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory transition-colors hover:border-acid/60 hover:text-acid"
                >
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
              <div className="flex flex-col">
                {CONTACT_LINKS.map((l) => (
                  <a
                    key={l.id}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center gap-3 border-b border-line py-4 transition-colors hover:border-acid/40"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-colors group-hover:border-acid/50 group-hover:text-acid">
                      {ICONS[l.id]}
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                        {l.sub}
                      </span>
                      <span className="break-all text-sm text-ivory/85 transition-colors group-hover:text-ivory">
                        {l.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-acid"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-5">
                <div>
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                    Location
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-ivory/85">
                    <MapPin size={13} className="text-acid" />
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

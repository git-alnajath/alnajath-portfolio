import type { ProjectKind } from "@/data/content";
import { Bird } from "./Icons";

const WAVE_BARS = [
  28, 46, 72, 40, 88, 56, 34, 66, 92, 50, 24, 60, 84, 38, 70, 52, 30, 90, 62,
  44, 76, 34, 58, 48, 86, 42, 64, 32, 78, 46, 68, 36,
];

const FORECAST = [
  { day: "Mon", temp: 29, bar: 70 },
  { day: "Tue", temp: 31, bar: 88 },
  { day: "Wed", temp: 30, bar: 80 },
  { day: "Thu", temp: 28, bar: 62 },
];

function WeatherIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-16 w-16" aria-hidden="true">
      <circle cx="64" cy="34" r="15" fill="#ffcf85" opacity="0.95" />
      <circle cx="64" cy="34" r="22" fill="#ffcf85" opacity="0.18" />
      <path
        d="M27 70c-9 0-15-6-15-14 0-8 6-14 14-14 3-10 12-17 23-17 13 0 23 9 25 21 8 1 14 7 14 15 0 6-4 9-10 9H27Z"
        fill="rgba(255,255,255,0.92)"
      />
      <path
        d="M31 70h44c5 0 8 3 8 7 0 3-2 6-6 6H38c-4 0-7-2-7-6v-7Z"
        fill="rgba(210,228,245,0.9)"
      />
    </svg>
  );
}

const shell =
  "absolute inset-0 flex items-center justify-center overflow-hidden p-5";

export default function ProjectVisual({ kind }: { kind: ProjectKind }) {
  if (kind === "ecommerce") {
    return (
      <div
        className={`${shell} bg-[radial-gradient(120%_120%_at_20%_0%,#1b1b21,#08080a_70%)]`}
        aria-hidden="true"
      >
        <div className="w-full max-w-[420px] overflow-hidden rounded-xl border border-white/10 bg-[#0d0d11] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2">
            <span className="flex gap-1">
              <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <i className="h-1.5 w-1.5 rounded-full bg-acid/70" />
            </span>
            <span className="ml-2 truncate font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
              forma.store / new-arrivals
            </span>
          </div>

          <div className="p-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-[10px] font-bold tracking-[0.18em] text-ivory">
                FORMA
              </span>
              <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/40">
                cart · 3
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <span className="font-mono text-[6.5px] uppercase tracking-[0.2em] text-acid/80">
                  SS / 26
                </span>
                <p className="mt-1 font-serif text-[19px] leading-[0.95] text-ivory">
                  Quiet luxury,
                  <br />
                  <em className="text-gold">redefined.</em>
                </p>
                <span className="mt-2 inline-block rounded-full bg-ivory px-2 py-1 font-mono text-[6.5px] uppercase tracking-[0.14em] text-ink">
                  Explore →
                </span>
              </div>
              <div className="h-[86px] rounded-lg bg-[linear-gradient(140deg,#e7d9c3,#b3925f_55%,#6d5638)]" />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                "linear-gradient(140deg,#d7b592,#a56a4c)",
                "linear-gradient(140deg,#3c4a57,#1f2830)",
                "linear-gradient(140deg,#e4d5bd,#b69c7a)",
              ].map((bg, i) => (
                <div key={i}>
                  <div
                    className="h-11 rounded-md"
                    style={{ background: bg }}
                  />
                  <div className="mt-1.5 h-1 w-3/4 rounded-full bg-white/15" />
                  <div className="mt-1 flex items-center justify-between">
                    <span className="h-1 w-5 rounded-full bg-white/10" />
                    <span className="font-mono text-[7px] text-white/50">
                      ${[84, 112, 68][i]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "weather") {
    return (
      <div
        className={`${shell} bg-[radial-gradient(110%_110%_at_80%_0%,#2a2b3d,#0a0a10_65%)]`}
        aria-hidden="true"
      >
        <div className="absolute right-4 top-2 h-28 w-28 rounded-full bg-[#ffcf85]/15 blur-2xl" />
        <div className="relative w-full max-w-[320px] rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-white/45">
                Chennai, IN
              </div>
              <div className="mt-1 font-display text-[40px] font-bold leading-none tracking-tight text-ivory">
                28<span className="align-top text-[16px] text-acid">°</span>
              </div>
              <div className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.12em] text-white/45">
                Partly cloudy · H 32° L 24°
              </div>
            </div>
            <WeatherIcon />
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {FORECAST.map((f) => (
              <div
                key={f.day}
                className="rounded-lg border border-white/[0.07] bg-black/25 p-2"
              >
                <div className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/45">
                  {f.day}
                </div>
                <div className="mt-1.5 h-8 w-full rounded-sm bg-white/[0.06]">
                  <div
                    className="w-full rounded-sm bg-gradient-to-t from-acid/30 to-acid"
                    style={{ height: `${f.bar}%`, marginTop: `${100 - f.bar}%` }}
                  />
                </div>
                <div className="mt-1.5 font-mono text-[8px] text-ivory">
                  {f.temp}°
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === "dessert") {
    return (
      <div
        className={`${shell} bg-[radial-gradient(110%_110%_at_20%_0%,#2a1a1e,#0a0708_70%)]`}
        aria-hidden="true"
      >
        <div className="w-full max-w-[320px]">
          <p className="font-serif text-[22px] italic leading-none text-ivory">
            Desserts
          </p>
          <p className="mt-1 font-mono text-[6.5px] uppercase tracking-[0.2em] text-white/40">
            small batch · made fresh
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {[
              { name: "Berry Cloud", price: "$12", bg: "linear-gradient(150deg,#f6c9d2,#c0637d)" },
              { name: "Cocoa Velvet", price: "$14", bg: "linear-gradient(150deg,#c79a72,#5d3a28)" },
            ].map((c) => (
              <div
                key={c.name}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
              >
                <div
                  className="h-12 rounded-lg"
                  style={{ background: c.bg }}
                />
                <div className="mt-2 text-[9px] font-semibold text-ivory">
                  {c.name}
                </div>
                <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-white/40">
                  {c.price} · add
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${shell} bg-[radial-gradient(110%_110%_at_50%_0%,#10221a,#070a08_70%)]`}
      aria-hidden="true"
    >
      <div className="w-full max-w-[320px]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-mint/80">
            Audio → Species
          </span>
          <Bird className="h-4 w-4 text-mint/80" />
        </div>

        <div className="mt-3 flex h-16 items-end gap-[3px] rounded-lg border border-white/[0.07] bg-black/30 p-2">
          {WAVE_BARS.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-mint/25 to-mint/80"
              style={{ height: `${h}%`, opacity: 0.45 + (h / 100) * 0.55 }}
            />
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-1.5">
          {["Feature extraction", "Model inference", "Species prediction"].map(
            (step, i) => (
              <div
                key={step}
                className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1.5"
              >
                <span className="h-1 w-1 rounded-full bg-mint" />
                <span className="text-[8.5px] text-white/70">{step}</span>
                <span className="ml-auto font-mono text-[7px] text-white/30">
                  0{i + 1}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

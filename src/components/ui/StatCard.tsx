"use client";

import { useCounter } from "@/hooks/useCounter";
import { useReveal } from "@/hooks/useReveal";

export interface Stat {
  num: number | string;
  suffix?: string;
  label: string;
  count?: boolean;
  decimal?: boolean;
}

export default function StatCard({ stat }: { stat: Stat }) {
  const [ref, visible] = useReveal(0.4);
  const value = useCounter(
    typeof stat.num === "number" ? stat.num : 0,
    stat.decimal,
    stat.count && visible
  );

  return (
    <div ref={ref} className="group relative p-5">
      <div className="font-display text-[clamp(28px,3.4vw,44px)] font-bold leading-none tracking-tight text-ivory transition-colors group-hover:text-acid">
        {stat.count ? (
          <>
            {value}
            <span className="text-acid">{stat.suffix}</span>
          </>
        ) : (
          stat.num
        )}
      </div>
      <div className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-dim">
        {stat.label}
      </div>
    </div>
  );
}

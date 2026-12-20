import { useReveal } from "../../hooks/useReveal";
import { useCounter } from "../../hooks/useCounter";
import { trackSpotlight } from "../../lib/spotlight";

interface StatCardProps {
  stat: {
    num: number | string;
    suffix?: string;
    label: string;
    count?: boolean;
    decimal?: boolean;
  };
}

export default function StatCard({ stat }: StatCardProps) {
  const [ref, visible] = useReveal(0.4);
  const val = useCounter(
    typeof stat.num === "number" ? stat.num : 0,
    stat.decimal,
    stat.count && visible
  );

  return (
    <div
      ref={ref}
      onMouseMove={trackSpotlight}
      className="stat-card spotlight h-full"
    >
      <div className="stat-num">
        {stat.count ? (
          <>
            {val}
            <span className="stat-suffix">{stat.suffix}</span>
          </>
        ) : (
          stat.num
        )}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

import type { CSSProperties } from "react";

interface MarqueeProps {
  items: string[];
  speed?: number;
  className?: string;
}

export default function Marquee({
  items,
  speed = 48,
  className = "",
}: MarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];
  const track = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {repeated.map((item, i) => (
        <span key={i} className="marquee-item">
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${className}`}
      style={{ "--marquee-speed": `${speed}s` } as CSSProperties}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}

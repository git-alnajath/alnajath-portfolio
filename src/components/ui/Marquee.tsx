import type { CSSProperties } from "react";
import { Sparkle } from "./Icons";

interface MarqueeProps {
  items: string[];
  speed?: number;
  className?: string;
}

export default function Marquee({ items, speed = 56, className = "" }: MarqueeProps) {
  // Repeat the list so each track is wider than large viewports, keeping the loop seamless.
  const repeated = [...items, ...items, ...items, ...items];
  const track = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {repeated.map((item, i) => (
        <span key={i} className="marquee-item">
          <span>{item}</span>
          <Sparkle size={11} />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${className}`}
      style={{ "--marquee-duration": `${speed}s` } as CSSProperties}
      aria-label={items.join(", ")}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}

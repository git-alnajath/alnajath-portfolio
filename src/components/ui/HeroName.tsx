import type { CSSProperties } from "react";

const NAME = "AL NAJATH";

export default function HeroName() {
  let index = 0;
  const nextIndex = () => index++ as number;

  return (
    <h1 className="hero-title" aria-label="Al Najath J">
      <span className="flex flex-wrap items-baseline" aria-hidden="true">
        {NAME.split(" ").map((word, wi, arr) => (
          <span
            key={wi}
            className="hero-word"
            style={{ marginRight: wi === arr.length - 1 ? "0.04em" : "0.22em" }}
          >
            {[...word].map((ch) => {
              const i = nextIndex();
              return (
                <span
                  key={i}
                  className="hero-char"
                  style={{ "--i": i } as CSSProperties}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        ))}
        <span className="inline-flex items-baseline">
          <span
            className="hero-dot"
            style={{ "--i": nextIndex() } as CSSProperties}
            aria-hidden="true"
          />
          <span
            className="hero-j"
            style={{ "--i": nextIndex() } as CSSProperties}
          >
            J
          </span>
        </span>
      </span>
    </h1>
  );
}

import { useState, useEffect, useRef } from "react";
import { ROLES } from "../../data/content";

export default function Typewriter() {
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [idx, setIdx] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = ROLES[idx];
    function tick() {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next.length === current.length) {
          timeoutRef.current = setTimeout(() => setDeleting(true), 1900);
          return;
        }
        timeoutRef.current = setTimeout(tick, 62);
      } else {
        const next = text.slice(0, -1);
        setText(next);
        if (next.length === 0) {
          setDeleting(false);
          setIdx((i) => (i + 1) % ROLES.length);
          timeoutRef.current = setTimeout(() => {}, 260);
          return;
        }
        timeoutRef.current = setTimeout(tick, 30);
      }
    }
    timeoutRef.current = setTimeout(tick, 70);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text, deleting, idx]);

  return (
    <div className="hero-typing">
      <span className="text-accent/60">//</span>
      <span className="hero-role">{text}</span>
      <span className="type-caret" aria-hidden="true" />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const wrap = wrapRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!wrap || !dot || !ring) return;

    document.body.classList.add("has-custom-cursor");
    wrap.style.display = "block";

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let raf = 0;
    let shown = false;

    const render = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(var(--cursor-scale, 1))`;
      raf = requestAnimationFrame(render);
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        rx = tx;
        ry = ty;
        wrap.style.opacity = "1";
      }
    };
    const onDown = () => ring.style.setProperty("--cursor-scale", "0.82");
    const onUp = () => ring.style.setProperty("--cursor-scale", "1");
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const interactive = target?.closest?.(
        "a, button, input, textarea, [role='button'], [data-cursor]"
      );
      wrap.classList.toggle("is-hover", !!interactive);
      const view = target?.closest?.("[data-cursor='view']");
      wrap.classList.toggle("is-view", !!view);
    };
    const onLeave = () => {
      shown = false;
      wrap.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="cursor-wrap"
      style={{ display: "none" }}
      aria-hidden="true"
    >
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-label">View</span>
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}

import { useEffect, useRef } from "react";

export default function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CELL = 42;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let w = 0;
    let h = 0;
    let raf = 0;
    let onScreen = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) drawFrame(true);
    };

    const drawFrame = (staticFrame = false) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      if (pointer.active) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 320);
        glow.addColorStop(0, "rgba(255, 75, 43, 0.07)");
        glow.addColorStop(1, "rgba(255, 75, 43, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      }

      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * CELL;
          const y = j * CELL;
          const d = pointer.active ? Math.hypot(x - pointer.x, y - pointer.y) : 9999;
          const g = Math.max(0, 1 - d / 210);
          ctx.beginPath();
          ctx.arc(x, y, 0.9 + g * 2.1, 0, Math.PI * 2);
          ctx.fillStyle =
            g > 0.01
              ? `rgba(255, 112, 78, ${0.12 + g * 0.75})`
              : "rgba(243, 240, 233, 0.1)";
          ctx.fill();
        }
      }

      if (pointer.active) {
        const nx = Math.round(pointer.x / CELL) * CELL;
        const ny = Math.round(pointer.y / CELL) * CELL;
        ctx.strokeStyle = "rgba(255, 75, 43, 0.12)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(nx + 0.5, 0);
        ctx.lineTo(nx + 0.5, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, ny + 0.5);
        ctx.lineTo(w, ny + 0.5);
        ctx.stroke();
      }

      if (!staticFrame && !reduce) raf = requestAnimationFrame(() => drawFrame());
    };

    const loop = () => {
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (onScreen) raf = requestAnimationFrame(() => drawFrame());
    };

    const onMove = (e: MouseEvent) => {
      const r = host.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.active = true;
      if (reduce) drawFrame(true);
    };
    const onLeave = () => {
      pointer.active = false;
      if (reduce) drawFrame(true);
    };

    resize();
    loop();

    const ro = new ResizeObserver(() => {
      resize();
      if (!reduce && onScreen) loop();
    });
    ro.observe(host);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      loop();
    });
    io.observe(host);

    host.addEventListener("mousemove", onMove);
    host.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

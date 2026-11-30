import { useEffect, useRef } from "react";

interface SpotlightImageProps {
  baseSrc: string;
  revealSrc: string;
  radius?: number;
  className?: string;
  baseAlt?: string;
  revealAlt?: string;
}

/**
 * Cursor-following spotlight: the reveal image sits on top of the base image
 * and is only visible through a soft circular mask that trails the cursor.
 */
export default function SpotlightImage({
  baseSrc,
  revealSrc,
  radius = 160,
  className = "",
  baseAlt = "",
  revealAlt = "",
}: SpotlightImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // target: where the cursor is; current: the eased spotlight position
  const target = useRef({ x: 0, y: 0, r: 0 });
  const current = useRef({ x: 0, y: 0, r: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      target.current.x = e.clientX - rect.left;
      target.current.y = e.clientY - rect.top;
      target.current.r = radius;
    };

    const onEnter = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      // snap position so the spotlight doesn't sweep in from the last spot
      current.current.x = e.clientX - rect.left;
      current.current.y = e.clientY - rect.top;
      onMove(e);
    };

    const onLeave = () => {
      target.current.r = 0;
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const c = current.current;
      const t = target.current;
      c.x = lerp(c.x, t.x, 0.18);
      c.y = lerp(c.y, t.y, 0.18);
      c.r = lerp(c.r, t.r, 0.12);
      el.style.setProperty("--spot-x", `${c.x}px`);
      el.style.setProperty("--spot-y", `${c.y}px`);
      el.style.setProperty("--spot-r", `${Math.max(c.r, 0.001)}px`);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [radius]);

  return (
    <div
      ref={containerRef}
      className={`spotlight-reveal relative select-none overflow-hidden ${className}`}
    >
      {/* Base image */}
      <img
        src={baseSrc}
        alt={baseAlt}
        draggable={false}
        className="block h-full w-full object-cover"
      />
      {/* Reveal image, clipped by the cursor-following circular mask */}
      <div className="spotlight-layer pointer-events-none absolute inset-0">
        <img
          src={revealSrc}
          alt={revealAlt}
          draggable={false}
          className="block h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

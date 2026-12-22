import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/** Leafy branch (autumn rose tones) that gently sways */
export function Branch({
  className = "",
  flip = false,
  tone = "rose",
}: {
  className?: string;
  flip?: boolean;
  tone?: "rose" | "gold";
}) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        rotate: flip ? -4 : 4,
        transformOrigin: flip ? "100% 100%" : "0% 100%",
        duration: 3.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, [flip]);

  const a = tone === "rose" ? "#d49a92" : "#e3b872";
  const b = tone === "rose" ? "#8f4b4f" : "#a8702f";
  const leaves = [
    { x: 40, y: 170, r: -70, s: 1.05 },
    { x: 70, y: 135, r: -35, s: 1.15 },
    { x: 105, y: 105, r: -60, s: 1 },
    { x: 130, y: 70, r: -15, s: 0.95 },
    { x: 55, y: 95, r: -110, s: 0.9 },
    { x: 90, y: 55, r: -95, s: 0.8 },
    { x: 150, y: 120, r: 10, s: 0.9 },
  ];
  return (
    <svg
      ref={ref}
      viewBox="0 0 220 220"
      className={`pointer-events-none ${className}`}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient id={`lg-${tone}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <path d="M10 215 C50 170 90 120 150 60" stroke="#7a3f3f" strokeWidth="2.5" fill="none" />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
          <path d="M0 0 C 18 -26 58 -26 78 0 C 58 26 18 26 0 0Z" fill={`url(#lg-${tone})`} opacity="0.92" />
          <path d="M2 0 L72 0" stroke="rgba(255,235,225,.55)" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}

/** Flowing silk drape */
export function Silk({
  className = "",
  from = "#f3b6b8",
  to = "#d98088",
  flip = false,
}: {
  className?: string;
  from?: string;
  to?: string;
  flip?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useRef(`silk-${Math.random().toString(36).slice(2, 8)}`).current;
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: 14,
        rotate: flip ? -2.5 : 2.5,
        duration: 5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(`#${id}-p`, {
        attr: {
          d: "M0 0 C 60 80 20 150 100 220 C 150 270 90 330 140 420 L 230 420 C 200 330 250 260 190 200 C 120 130 170 60 120 0 Z",
        },
        duration: 4.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, [flip, id]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 240 420"
      className={`pointer-events-none ${className}`}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="0.55" stopColor={to} />
          <stop offset="1" stopColor={from} />
        </linearGradient>
      </defs>
      <path
        id={`${id}-p`}
        d="M0 0 C 80 60 10 140 90 210 C 160 270 80 340 150 420 L 240 420 C 190 340 260 270 200 200 C 130 130 190 60 130 0 Z"
        fill={`url(#${id})`}
        opacity="0.92"
      />
      <path
        d="M30 0 C 100 70 40 140 110 215 C 170 280 110 350 170 420"
        stroke="rgba(255,255,255,.35)"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

export default function Cursor() {
  const glow = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const g = glow.current!;
    const r = ring.current!;
    gsap.set([g, r], { opacity: 0 });
    const gx = gsap.quickTo(g, "x", { duration: 0.9, ease: "power3" });
    const gy = gsap.quickTo(g, "y", { duration: 0.9, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.25, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.25, ease: "power3" });

    const move = (e: MouseEvent) => {
      gx(e.clientX - 200);
      gy(e.clientY - 200);
      rx(e.clientX - 14);
      ry(e.clientY - 14);
      gsap.to([g, r], { opacity: 1, duration: 0.4, overwrite: "auto" });
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const hot = !!t.closest("a, button, input, [data-hover]");
      gsap.to(r, { scale: hot ? 2 : 1, duration: 0.35, ease: "power3.out" });
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div
        ref={glow}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[400px] w-[400px] rounded-full md:block"
        style={{
          background: "radial-gradient(circle, rgba(255,190,190,.35) 0%, rgba(255,190,190,0) 65%)",
          mixBlendMode: "soft-light",
        }}
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-7 w-7 rounded-full border border-white md:block"
        style={{ mixBlendMode: "difference" }}
      />
    </>
  );
}

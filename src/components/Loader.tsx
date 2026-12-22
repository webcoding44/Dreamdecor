import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        ".ld-char",
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, ease: "power4.out", stagger: 0.04 },
      )
        .fromTo(".ld-line", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, 0.3)
        .to(".ld-inner", { opacity: 0, y: -20, duration: 0.45, ease: "power2.in" }, 1.35)
        .to(root.current, { yPercent: -100, duration: 1, ease: "power4.inOut" }, 1.5)
        .set(root.current, { display: "none" });
    }, root);
    return () => ctx.revert();
  }, []);

  const word = "DreamDécor";
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        background: "radial-gradient(circle at 50% 40%, #5a2638 0%, #2f1020 80%)",
        borderRadius: "0 0 50% 50% / 0 0 60px 60px",
      }}
    >
      <div className="ld-inner text-center">
        <div className="font-display text-5xl tracking-wide text-white md:text-7xl">
          {word.split("").map((c, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span className="ld-char inline-block">{c}</span>
            </span>
          ))}
        </div>
        <div className="ld-line mx-auto mt-4 h-px w-40 origin-left bg-rose/70" />
        <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-rose/80">Where home meets imagination</p>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import bg from "../assets/atmosphere.jpg";
import calm from "../assets/calm.jpg";
import bold from "../assets/bold.jpg";
import artistic from "../assets/artistic.jpg";
import natural from "../assets/natural.jpg";
import { Branch, Silk } from "./Decor";

const moods = [
  { name: "Calm", img: calm, glow: "#e8d3c2" },
  { name: "Bold", img: bold, glow: "#c0283f" },
  { name: "Artistic", img: artistic, glow: "#4a6fc9" },
  { name: "Natural", img: natural, glow: "#6fae5e" },
];

export default function Atmosphere() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".at-bg",
        { yPercent: -8, scale: 1.18 },
        {
          yPercent: 8,
          scale: 1.18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      const st = { trigger: root.current, start: "top 55%" };
      gsap.from(".at-fade", { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: st });
      gsap.from(".at-line", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out", scrollTrigger: st });
      gsap.from(".mood", {
        y: 80,
        opacity: 0,
        scale: 0.8,
        duration: 1,
        stagger: 0.12,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: ".mood-row", start: "top 90%" },
      });
      gsap.to(".mood-arch", {
        y: -6,
        duration: 2.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.3, from: "start" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[620px] overflow-hidden bg-cream">
      <div className="absolute inset-0 overflow-hidden">
        <img src={bg} alt="" className="at-bg h-full w-full object-cover object-[30%_60%]" />
      </div>
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cream to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-l from-cream/80 via-cream/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#3f121b]/45 to-transparent" />

      <Silk className="absolute -right-6 top-6 hidden h-[420px] w-[140px] opacity-70 md:block" from="#f7c9c9" to="#e8a0a8" />
      <Branch className="absolute -right-6 bottom-0 h-56 w-56 opacity-95" flip tone="gold" />

      <div className="relative mx-auto flex min-h-[620px] max-w-[1280px] items-start justify-end px-6 pb-24 pt-24 lg:px-10">
        <div className="w-full max-w-[460px] lg:mr-[3%]">
          <p className="at-fade mb-3 text-[10px] font-medium uppercase tracking-[0.25em] text-plum/80">Shop by Mood</p>
          <h2 className="font-display text-[clamp(36px,4vw,54px)] leading-[1] text-plum">
            {["Create", "Your Atmosphere"].map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <span className="at-line block">{l}</span>
              </span>
            ))}
          </h2>

          <div className="mood-row mt-8 flex gap-4 md:gap-5">
            {moods.map((m) => (
              <button key={m.name} className="mood group flex flex-col items-center gap-3">
                <div className="mood-arch relative">
                  <div
                    className="absolute inset-0 rounded-t-full rounded-b-xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-80"
                    style={{ background: m.glow }}
                  />
                  <div className="relative h-[118px] w-[88px] overflow-hidden rounded-t-full rounded-b-xl border-2 border-white/80 shadow-[0_15px_30px_-12px_rgba(90,30,50,.6)] transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-110 group-hover:border-white md:h-[130px] md:w-[96px]">
                    <img
                      src={m.img}
                      alt={m.name}
                      className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                  </div>
                </div>
                <span className="text-[11.5px] font-medium text-plum transition-colors group-hover:text-wine">
                  {m.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

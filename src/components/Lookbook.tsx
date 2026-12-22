import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import img from "../assets/lookbook.jpg";
import { ArrowRight } from "./icons";
import Magnetic from "./Magnetic";

const spots = [
  { x: "20%", y: "47%", name: "Ruby Glass Vase", price: "$129" },
  { x: "77%", y: "42%", name: "Aura Glass Lamp", price: "$149" },
];

export default function Lookbook() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: "top 75%" };
      gsap.from(".lb-fade", { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: st });
      gsap.from(".lb-line", {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: st,
      });
      gsap.fromTo(
        ".lb-shape",
        { clipPath: "inset(0% 0% 0% 100%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "power4.inOut", scrollTrigger: st },
      );
      gsap.fromTo(
        ".lb-img",
        { scale: 1.35 },
        {
          scale: 1.08,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.from(".lb-spot", {
        scale: 0,
        duration: 0.9,
        stagger: 0.2,
        delay: 0.8,
        ease: "back.out(2.5)",
        scrollTrigger: st,
      });
      gsap.to(".lb-float", { y: -14, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: 0.6 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-cream pb-6 pt-14">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#f3c9c0]/50 blur-3xl" />
      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-10 px-6 lg:flex-row lg:items-center lg:px-10">
        <div className="relative z-10 w-full shrink-0 lg:w-[300px]">
          <p className="lb-fade mb-4 text-[10px] font-medium uppercase tracking-[0.25em] text-plum/80">
            Curated Spaces
          </p>
          <h2 className="font-display text-[clamp(40px,4.4vw,60px)] leading-[1] text-plum">
            {["Style", "Beyond", "Reality"].map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <span className="lb-line block">{l}</span>
              </span>
            ))}
          </h2>
          <p className="lb-fade mt-5 max-w-[250px] text-[12.5px] leading-relaxed text-plum/80">
            Discover handpicked décor that blends art, emotion, and function.
          </p>
          <div className="lb-fade mt-7">
            <Magnetic>
              <a
                href="#products"
                style={{ ["--sweep" as string]: "#a33243" }}
                className="btn-sweep inline-flex items-center gap-3 rounded-full bg-wine px-6 py-3 text-[12px] font-semibold text-white shadow-[0_15px_30px_-12px_rgba(95,27,39,.8)]"
              >
                Explore Lookbook <ArrowRight className="arrow" width={14} height={14} />
              </a>
            </Magnetic>
          </div>
        </div>

        <div
          className="relative w-full flex-1 lg:-mr-[calc(max(24px,(100vw-1280px)/2))]"
          style={{ minHeight: 320 }}
        >
          <div
            className="lb-shape group relative h-[340px] w-full overflow-hidden shadow-[0_40px_80px_-30px_rgba(150,60,70,.5)] md:h-[420px]"
            style={{ borderRadius: "46% 0 0 54% / 62% 0 0 38%" }}
          >
            <img src={img} alt="Curated space" className="lb-img h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/25 via-transparent to-transparent" />

            {spots.map((s) => (
              <div key={s.name} className="lb-spot group/spot absolute" style={{ left: s.x, top: s.y }}>
                <button data-hover className="relative flex h-6 w-6 items-center justify-center">
                  <span className="pulse-ring absolute inset-0 rounded-full bg-white/80" />
                  <span className="relative h-3 w-3 rounded-full bg-white shadow-lg ring-4 ring-white/40 transition-transform duration-300 group-hover/spot:scale-125" />
                </button>
                <div className="pointer-events-none absolute left-1/2 top-9 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-xl bg-white/90 px-3 py-2 text-[11px] opacity-0 shadow-xl backdrop-blur transition-all duration-300 group-hover/spot:translate-y-0 group-hover/spot:opacity-100">
                  <span className="font-semibold text-plum">{s.name}</span>
                  <span className="ml-2 text-wine">{s.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="lb-float absolute -top-4 right-[18%] hidden h-5 w-5 rounded-full bg-gradient-to-br from-white to-rose shadow-lg md:block" />
          <div className="lb-float absolute -bottom-3 left-[12%] hidden h-3 w-3 rounded-full bg-gradient-to-br from-white to-rose shadow-lg md:block" />
        </div>
      </div>
    </section>
  );
}

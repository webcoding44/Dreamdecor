import { useEffect, useMemo, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import heroImg from "../assets/hero.jpg";
import { ArrowRight, PlayIcon } from "./icons";
import Magnetic from "./Magnetic";

const WAVE =
  "M0,80 C240,10 480,10 720,70 C960,130 1200,130 1440,80 C1680,10 1920,10 2160,70 C2400,130 2640,130 2880,80 L2880,170 L0,170 Z";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 0.6 + Math.random() * 0.9,
      })),
    [],
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 1.7 });
      tl.fromTo(".hero-bg", { scale: 1.3, opacity: 0 }, { scale: 1.06, opacity: 1, duration: 2.6 }, 0)
        .from(".hero-line", { yPercent: 115, rotate: 3, duration: 1.4, stagger: 0.15 }, 0.25)
        .from(".hero-fade", { y: 30, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.7)
        .from(".hero-wave", { yPercent: 100, duration: 1.6, ease: "power3.out" }, 0.6);

      // scroll parallax
      gsap.to(".hero-bg-inner", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-text", {
        y: -80,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: true },
      });

      // wave drift
      gsap.to(".wave-a", { xPercent: -50, duration: 28, repeat: -1, ease: "none" });
      gsap.fromTo(".wave-b", { xPercent: -50 }, { xPercent: 0, duration: 40, repeat: -1, ease: "none" });

      // ambient orbs
      gsap.utils.toArray<HTMLElement>(".orb").forEach((o, i) => {
        gsap.to(o, {
          x: gsap.utils.random(-60, 60),
          y: gsap.utils.random(-40, 40),
          scale: gsap.utils.random(0.8, 1.4),
          duration: gsap.utils.random(4, 8),
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: i * 0.3,
        });
      });

      // falling petals
      const h = root.current?.offsetHeight ?? 800;
      gsap.utils.toArray<HTMLElement>(".petal").forEach((p) => {
        gsap.set(p, { y: -40, rotation: gsap.utils.random(0, 360) });
        gsap.to(p, {
          y: h + 40,
          x: `+=${gsap.utils.random(-160, 160)}`,
          rotation: `+=${gsap.utils.random(200, 600)}`,
          duration: gsap.utils.random(9, 18),
          repeat: -1,
          delay: gsap.utils.random(0, 10),
          ease: "none",
        });
        gsap.to(p, {
          rotationX: 360,
          duration: gsap.utils.random(2, 4),
          repeat: -1,
          ease: "none",
        });
      });

      // mouse parallax
      const mx = gsap.quickTo(".hero-bg-mouse", "x", { duration: 1.4, ease: "power3" });
      const my = gsap.quickTo(".hero-bg-mouse", "y", { duration: 1.4, ease: "power3" });
      const tx = gsap.quickTo(".hero-text", "x", { duration: 1.4, ease: "power3" });
      const move = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        mx(-nx * 36);
        my(-ny * 22);
        tx(nx * 10);
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    }, root);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-[#3a1b33] lg:h-[88vh] lg:max-h-[860px]"
    >
      {/* background layers */}
      <div className="hero-bg absolute inset-0">
        <div className="hero-bg-mouse absolute -inset-10">
          <div className="hero-bg-inner absolute inset-0">
            <img
              src={heroImg}
              alt="Floating dreamscape living room"
              className="h-full w-full object-cover object-[62%_40%]"
            />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#2f1230]/70 via-[#2f1230]/15 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#2a0f28]/55 to-transparent" />

      {/* ambient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="orb absolute left-[58%] top-[18%] h-40 w-40 rounded-full bg-[#ffd6c9]/25 blur-3xl" />
        <div className="orb absolute left-[78%] top-[45%] h-56 w-56 rounded-full bg-[#ff9fb8]/20 blur-3xl" />
        <div className="orb absolute left-[8%] top-[62%] h-44 w-44 rounded-full bg-[#c58bd8]/20 blur-3xl" />
      </div>

      {/* petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {petals.map((p) => (
          <span key={p.id} className="petal" style={{ left: `${p.left}%`, transform: `scale(${p.size})` }} />
        ))}
      </div>

      {/* content */}
      <div className="hero-text relative z-10 mx-auto flex h-full max-w-[1320px] flex-col justify-center px-6 pb-24 pt-24 lg:px-10">
        <p className="hero-fade mb-5 text-[10px] font-medium uppercase tracking-[0.28em] text-white/85">
          Home Décor Store
        </p>
        <h1 className="font-display text-[clamp(46px,6vw,92px)] font-normal leading-[0.98] tracking-[-0.01em] text-white drop-shadow-[0_4px_30px_rgba(50,10,40,.35)]">
          {["Turn Your", "Home into a", "Dreamscape"].map((l) => (
            <span key={l} className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block origin-left">{l}</span>
            </span>
          ))}
        </h1>
        <p className="hero-fade mt-6 max-w-[330px] text-[13px] leading-relaxed text-white/90">
          Extraordinary décor pieces for
          <br />
          extraordinary living.
        </p>

        <div className="hero-fade mt-8 flex items-center gap-6">
          <Magnetic>
            <a
              href="#products"
              style={{ ["--sweep" as string]: "#e9b7b0" }}
              className="btn-sweep inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-[12px] font-semibold text-plum shadow-[0_15px_40px_-10px_rgba(0,0,0,.4)]"
            >
              Shop the Collection
              <ArrowRight className="arrow" width={14} height={14} />
            </a>
          </Magnetic>
          <Magnetic>
            <button className="group flex items-center gap-3 text-[12px] font-medium text-white">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/70 transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-plum">
                <span className="absolute inset-0 animate-ping rounded-full border border-white/50" />
                <PlayIcon />
              </span>
              Watch Story
            </button>
          </Magnetic>
        </div>
      </div>

      {/* scroll hint */}
      <div className="hero-fade absolute bottom-28 right-10 z-10 hidden flex-col items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-white/80 lg:flex">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/30">
          <span className="absolute inset-x-0 top-0 h-4 animate-[drop_1.8s_ease-in-out_infinite] bg-white" />
        </span>
      </div>

      {/* wavy cream bottom */}
      <div className="hero-wave pointer-events-none absolute inset-x-0 -bottom-px z-20 h-[110px] overflow-hidden md:h-[150px]">
        <svg className="wave-b absolute bottom-0 left-0 h-full w-[200%]" viewBox="0 0 2880 170" preserveAspectRatio="none">
          <path d={WAVE} fill="#f8eee8" opacity="0.55" />
        </svg>
        <svg
          className="wave-a absolute bottom-0 left-0 h-[85%] w-[200%]"
          viewBox="0 0 2880 170"
          preserveAspectRatio="none"
        >
          <path d={WAVE} fill="#f8eee8" />
        </svg>
      </div>

      <style>{`@keyframes drop{0%{transform:translateY(-100%)}100%{transform:translateY(300%)}}`}</style>
    </section>
  );
}

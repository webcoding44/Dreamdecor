import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "../lib/gsap";

const S = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 80 80" className="icon h-[68%] w-[68%] drop-shadow-[0_6px_6px_rgba(90,40,40,.25)]">
    <defs>
      <linearGradient id="gWhite" x1="0" x2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#cfc6c3" />
      </linearGradient>
      <linearGradient id="gShade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff2cf" />
        <stop offset="1" stopColor="#f2b970" />
      </linearGradient>
      <linearGradient id="gTan" x1="0" x2="1">
        <stop offset="0" stopColor="#e3c79c" />
        <stop offset="1" stopColor="#b98f5b" />
      </linearGradient>
      <linearGradient id="gGold" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#f7dc95" />
        <stop offset="1" stopColor="#b57f2c" />
      </linearGradient>
      <linearGradient id="gRed" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#b52a38" />
        <stop offset="1" stopColor="#6c1220" />
      </linearGradient>
      <linearGradient id="gPot" x1="0" x2="1">
        <stop offset="0" stopColor="#f2f0ee" />
        <stop offset="1" stopColor="#b5afac" />
      </linearGradient>
      <linearGradient id="gLeaf" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#7fae6a" />
        <stop offset="1" stopColor="#3d7146" />
      </linearGradient>
    </defs>
    {children}
  </svg>
);

const items: { name: string; art: ReactNode }[] = [
  {
    name: "Sculptures",
    art: (
      <S>
        <ellipse cx="40" cy="76" rx="18" ry="3" fill="rgba(80,40,40,.2)" />
        <rect x="26" y="68" width="28" height="7" rx="2" fill="url(#gWhite)" />
        <path d="M32 68 V54 Q40 50 48 54 V68Z" fill="url(#gWhite)" />
        <ellipse cx="40" cy="33" rx="14" ry="19" fill="url(#gWhite)" />
        <path d="M40 30 q-3 8 0 10 q3 0 3 -1" stroke="#a79e9b" strokeWidth="1.5" fill="none" />
        <path d="M32 29 q4 -2 6 0 M44 29 q4 -2 6 0" stroke="#a79e9b" strokeWidth="1.3" fill="none" />
        <path d="M30 22 q10 -12 22 -2" stroke="#e5ddda" strokeWidth="3" fill="none" />
      </S>
    ),
  },
  {
    name: "Lighting",
    art: (
      <S>
        <circle cx="40" cy="36" r="26" fill="#ffe3a8" opacity=".45" />
        <ellipse cx="40" cy="76" rx="14" ry="3" fill="rgba(80,40,40,.2)" />
        <ellipse cx="40" cy="72" rx="13" ry="4" fill="#7a4a2a" />
        <rect x="37" y="52" width="6" height="20" fill="#8a5632" />
        <path d="M22 50 Q22 20 40 16 Q58 20 58 50 Q40 56 22 50Z" fill="url(#gShade)" />
        <path d="M30 24 Q34 36 33 49" stroke="rgba(255,255,255,.7)" strokeWidth="2" fill="none" />
      </S>
    ),
  },
  {
    name: "Vases",
    art: (
      <S>
        <ellipse cx="40" cy="76" rx="16" ry="3" fill="rgba(80,40,40,.2)" />
        <path
          d="M34 12 h12 v10 c16 6 20 22 14 38 c-3 9 -11 14 -20 14 s-17 -5 -20 -14 c-6 -16 -2 -32 14 -38 z"
          fill="url(#gTan)"
        />
        <g fill="rgba(120,80,40,.35)">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <circle key={`${r}${c}`} cx={26 + c * 7 + (r % 2) * 3} cy={34 + r * 9} r="1.8" />
            ))
          )}
        </g>
        <path d="M30 34 q-4 14 0 24" stroke="rgba(255,255,255,.5)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </S>
    ),
  },
  {
    name: "Wall Art",
    art: (
      <S>
        <ellipse cx="34" cy="40" rx="18" ry="11" transform="rotate(-35 34 40)" stroke="url(#gGold)" strokeWidth="7" fill="none" />
        <ellipse cx="46" cy="40" rx="18" ry="11" transform="rotate(35 46 40)" stroke="url(#gGold)" strokeWidth="7" fill="none" />
        <ellipse cx="40" cy="26" rx="8" ry="5" stroke="url(#gGold)" strokeWidth="6" fill="none" />
        <path d="M24 30 q4 -6 10 -8" stroke="rgba(255,255,255,.7)" strokeWidth="2" fill="none" />
      </S>
    ),
  },
  {
    name: "Cushions",
    art: (
      <S>
        <ellipse cx="40" cy="70" rx="26" ry="4" fill="rgba(80,40,40,.2)" />
        <path d="M12 26 Q40 14 68 26 Q72 44 68 62 Q40 72 12 62 Q8 44 12 26Z" fill="url(#gRed)" />
        <path d="M16 30 Q40 20 64 30" stroke="rgba(255,150,150,.5)" strokeWidth="2" fill="none" />
        <path d="M22 36 Q40 48 58 36 M22 52 Q40 40 58 52" stroke="rgba(0,0,0,.18)" strokeWidth="1.5" fill="none" />
      </S>
    ),
  },
  {
    name: "Mirrors",
    art: (
      <S>
        <ellipse cx="40" cy="76" rx="14" ry="2.5" fill="rgba(80,40,40,.2)" />
        <path d="M22 74 V34 a18 18 0 0 1 36 0 V74 Z" fill="url(#gGold)" />
        <path d="M27 70 V34 a13 13 0 0 1 26 0 V70 Z" fill="#fbe9e6" />
        <path d="M30 66 L48 30 M36 68 L52 40" stroke="rgba(255,255,255,.9)" strokeWidth="3" />
      </S>
    ),
  },
  {
    name: "Planters",
    art: (
      <S>
        <ellipse cx="40" cy="77" rx="14" ry="2.5" fill="rgba(80,40,40,.2)" />
        {[-50, -25, 0, 25, 50, -70, 70].map((r, i) => (
          <ellipse
            key={i}
            cx="40"
            cy="26"
            rx="5"
            ry="15"
            fill="url(#gLeaf)"
            transform={`rotate(${r} 40 50) translate(0 ${i > 4 ? 8 : 0})`}
          />
        ))}
        <path d="M24 50 h32 l-4 25 h-24 z" fill="url(#gPot)" />
        <rect x="22" y="47" width="36" height="6" rx="2" fill="url(#gPot)" />
      </S>
    ),
  },
];

export default function Categories() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cat", {
        y: 70,
        opacity: 0,
        scale: 0.85,
        duration: 1.1,
        stagger: 0.09,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: root.current, start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const enter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const icon = e.currentTarget.querySelector(".icon");
    gsap.fromTo(icon, { rotate: -10, y: 0 }, { rotate: 0, y: -4, duration: 0.9, ease: "elastic.out(1, 0.3)" });
  };
  const leave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget.querySelector(".icon"), { y: 0, duration: 0.4 });
  };

  return (
    <section ref={root} className="relative -mt-6 bg-cream pb-6 pt-2">
      <div className="mx-auto grid max-w-[1200px] grid-cols-3 gap-x-4 gap-y-8 px-6 sm:grid-cols-4 lg:grid-cols-7">
        {items.map((it) => (
          <button
            key={it.name}
            onMouseEnter={enter}
            onMouseLeave={leave}
            className="cat group flex flex-col items-center gap-3 text-center"
          >
            <div className="relative flex aspect-[0.82] w-full max-w-[124px] items-end justify-center overflow-hidden rounded-t-full rounded-b-[18px] bg-gradient-to-b from-[#f2dcd2] to-[#e7c6b9] pb-3 shadow-[0_10px_25px_-12px_rgba(120,60,60,.4)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_25px_40px_-12px_rgba(150,60,70,.5)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,.95),rgba(255,255,255,0)_65%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-[#d9877f]/50 to-transparent transition-all duration-500 group-hover:h-full" />
              <div className="relative flex h-full w-full items-end justify-center">{it.art}</div>
            </div>
            <span className="relative text-[11px] font-medium text-plum after:absolute after:-bottom-1 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-wine after:transition-all after:duration-500 group-hover:after:w-full">
              {it.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

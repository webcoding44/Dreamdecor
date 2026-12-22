import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { ArrowLeft, ArrowRight, BagIcon, HeartIcon, StarIcon } from "./icons";
import { Branch } from "./Decor";
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";

type Product = { id: number; name: string; price: number; rating: number; reviews: number; img: string };

const products: Product[] = [
  { id: 1, name: "Orbit Sculpture", price: 129, rating: 4.8, reviews: 320, img: p1 },
  { id: 2, name: "Cloud Table Lamp", price: 89, rating: 4.7, reviews: 412, img: p2 },
  { id: 3, name: "Wavy Ceramic Vase", price: 99, rating: 4.8, reviews: 288, img: p3 },
  { id: 4, name: "Aura Glass Lamp", price: 149, rating: 4.9, reviews: 186, img: p4 },
];

export default function Featured({
  onAdd,
  onWish,
}: {
  onAdd: (el: HTMLElement) => void;
  onWish: (liked: boolean) => void;
}) {
  const root = useRef<HTMLElement>(null);
  const [items, setItems] = useState(products);
  const [liked, setLiked] = useState<number[]>([]);
  const dir = useRef(1);
  const busy = useRef(false);
  const didMount = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: "top 75%" };
      gsap.from(".ft-head", { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: st });
      gsap.from(".prod-card", {
        y: 90,
        opacity: 0,
        rotateX: -25,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: ".prod-grid", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // slide-in after reorder
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    gsap.fromTo(
      ".prod-card",
      { x: dir.current * 80, opacity: 0, rotateY: dir.current * 25 },
      {
        x: 0,
        opacity: 1,
        rotateY: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power4.out",
        onComplete: () => {
          busy.current = false;
        },
      },
    );
  }, [items]);

  const go = (d: 1 | -1) => {
    if (busy.current) return;
    busy.current = true;
    dir.current = d;
    gsap.to(".prod-card", {
      x: -d * 80,
      opacity: 0,
      rotateY: -d * 25,
      duration: 0.4,
      stagger: 0.05,
      ease: "power3.in",
      onComplete: () =>
        setItems((cur) => (d === 1 ? [...cur.slice(1), cur[0]] : [cur[cur.length - 1], ...cur.slice(0, -1)])),
    });
  };

  const tilt = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: px * 12, rotateX: -py * 12, duration: 0.5, ease: "power2.out", transformPerspective: 800 });
    gsap.to(el.querySelector(".prod-img"), { x: px * 14, y: py * 14, duration: 0.6, ease: "power2.out" });
  };
  const untilt = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1,0.5)" });
    gsap.to(el.querySelector(".prod-img"), { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
  };

  const toggleLike = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    const isLiked = liked.includes(id);
    setLiked((l) => (isLiked ? l.filter((x) => x !== id) : [...l, id]));
    onWish(!isLiked);
    gsap.fromTo(e.currentTarget, { scale: 0.5 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,0.35)" });
  };

  return (
    <section id="products" ref={root} className="relative overflow-hidden bg-cream pb-16 pt-12">
      <Branch className="absolute -left-10 top-[40%] hidden h-56 w-56 opacity-90 lg:block" />
      <Branch className="absolute -left-4 top-[62%] hidden h-48 w-48 opacity-80 lg:block" tone="gold" />

      <div className="relative mx-auto max-w-[1180px] px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="ft-head mb-3 text-[10px] font-medium uppercase tracking-[0.25em] text-plum/80">
              Featured Products
            </p>
            <h2 className="ft-head font-display text-[clamp(32px,3.4vw,46px)] leading-[1.02] text-plum">
              Artful Pieces
              <br />
              for Modern Living
            </h2>
          </div>
          <div className="ft-head flex gap-3">
            {[-1, 1].map((d) => (
              <button
                key={d}
                aria-label={d === 1 ? "Next" : "Previous"}
                onClick={() => go(d as 1 | -1)}
                className="group flex h-9 w-9 items-center justify-center rounded-full border border-plum/60 text-plum transition-all duration-300 hover:scale-110 hover:border-wine hover:bg-wine hover:text-white"
              >
                {d === 1 ? (
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                ) : (
                  <ArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="prod-grid grid grid-cols-1 gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <article
              key={p.id}
              onMouseMove={tilt}
              onMouseLeave={untilt}
              className="prod-card group relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#f4e2da] to-[#f9efe9] shadow-[0_15px_40px_-20px_rgba(120,60,60,.45)] transition-shadow duration-500 hover:shadow-[0_35px_60px_-20px_rgba(150,50,70,.55)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <button
                aria-label="Wishlist"
                onClick={(e) => toggleLike(e, p.id)}
                className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/60 text-plum backdrop-blur transition hover:bg-white"
              >
                <HeartIcon
                  width={15}
                  height={15}
                  className={liked.includes(p.id) ? "fill-[#c0283f] text-[#c0283f]" : ""}
                />
              </button>

              <div className="relative aspect-[1.25] overflow-hidden">
                <div className="prod-img h-full w-full">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-full w-full scale-100 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.12]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#f9efe9] via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-2 left-3 translate-y-4 rounded-full bg-white/80 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-wine opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Quick view
                </span>
              </div>

              <div className="flex items-end justify-between px-4 pb-4 pt-2">
                <div>
                  <h3 className="text-[12.5px] font-semibold text-plum">{p.name}</h3>
                  <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                    <span className="font-semibold text-plum">${p.price}</span>
                    <span className="flex items-center gap-1 text-[#e0a233]">
                      <StarIcon />
                      <span className="text-plum/70">
                        {p.rating} ({p.reviews})
                      </span>
                    </span>
                  </div>
                </div>
                <button
                  aria-label={`Add ${p.name} to cart`}
                  onClick={(e) => {
                    onAdd(e.currentTarget);
                    gsap.fromTo(e.currentTarget, { scale: 0.7 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,0.4)" });
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-wine text-white shadow-[0_8px_16px_-6px_rgba(95,27,39,.8)] transition-all duration-300 hover:rotate-[-12deg] hover:bg-[#a33243]"
                >
                  <BagIcon width={14} height={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

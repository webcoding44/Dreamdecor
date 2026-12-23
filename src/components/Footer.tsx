import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import {
  ArrowRight,
  BoxIcon,
  FacebookIcon,
  HeadsetIcon,
  InstagramIcon,
  PinterestIcon,
  ShieldIcon,
  TruckIcon,
  YoutubeIcon,
} from "./icons";
import { Silk } from "./Decor";

const features = [
  { icon: <TruckIcon />, t: "Free Shipping", s: "On orders over $99" },
  { icon: <BoxIcon />, t: "Easy Returns", s: "30-day return policy" },
  { icon: <ShieldIcon />, t: "Secure Checkout", s: "Your data is protected" },
  { icon: <HeadsetIcon />, t: "24/7 Support", s: "Always here for you" },
];

const cols = [
  { h: "Shop", l: [["All Products", "#shop"], ["New Arrivals", "#shop"], ["Best Sellers", "#shop"], ["Sale", "#shop"]] },
  { h: "Discover", l: [["Collections", "#collections"], ["Inspiration", "#inspiration"], ["Our Story", "#about"], ["Sustainability", "#about"]] },
  { h: "Help", l: [["FAQs", "#about"], ["Shipping", "#about"], ["Returns", "#about"], ["Contact", "#about"]] },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: "top 85%" };
      gsap.from(".fe", { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: st });
      gsap.from(".fc", { y: 30, opacity: 0, duration: 1, stagger: 0.1, delay: 0.4, ease: "power3.out", scrollTrigger: st });
      gsap.from(".fe-line", { scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "power4.inOut", scrollTrigger: st });
    }, root);
    return () => ctx.revert();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    gsap.fromTo(".nl-btn", { rotate: -360, scale: 0.6 }, { rotate: 0, scale: 1, duration: 1, ease: "elastic.out(1,0.5)" });
    setEmail("");
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <footer
      ref={root}
      className="relative overflow-hidden text-white"
      style={{ background: "linear-gradient(180deg,#4a1a26 0%,#3a1320 100%)" }}
    >
      <Silk className="absolute -left-10 top-0 hidden h-[320px] w-[120px] opacity-60 md:block" from="#8f2a3a" to="#5b1523" />
      <Silk
        className="absolute -right-8 bottom-0 hidden h-[340px] w-[130px] opacity-60 md:block"
        from="#9c3040"
        to="#5b1523"
        flip
      />

      <div className="relative mx-auto max-w-[1180px] px-6 pb-8 pt-9">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {features.map((f) => (
            <div key={f.t} className="fe group flex items-center gap-3">
              <span className="text-rose transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-[-6deg]">
                {f.icon}
              </span>
              <div>
                <p className="text-[11.5px] font-semibold">{f.t}</p>
                <p className="text-[10.5px] text-white/65">{f.s}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="fe-line my-7 h-px bg-white/20" />

        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(3,0.8fr)_1.6fr]">
          <div className="fc">
            <p className="font-display text-[26px] leading-none">
              DreamDécor<sup className="text-[9px] opacity-80">°</sup>
            </p>
            <p className="mt-3 max-w-[170px] text-[11px] leading-relaxed text-white/70">
              Where home décor meets imagination.
            </p>
            <div className="mt-5 flex gap-4 text-white/90">
              {[InstagramIcon, PinterestIcon, FacebookIcon, YoutubeIcon].map((I, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="social"
                  className="transition-all duration-300 hover:-translate-y-1 hover:scale-125 hover:text-rose"
                >
                  <I />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.h} className="fc">
              <h4 className="mb-3 text-[11.5px] font-semibold">{c.h}</h4>
              <ul className="space-y-2 text-[11px] text-white/70">
                {c.l.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="foot-link">
                    {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="fc">
            <h4 className="mb-3 text-[11.5px] font-semibold">Stay in the Loop</h4>
            <p className="mb-4 text-[11px] leading-relaxed text-white/70">
              Get décor inspiration, new arrivals
              <br />
              and exclusive offers.
            </p>
            <form
              onSubmit={submit}
              className="group flex items-center rounded-full bg-white/95 p-1 pl-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)] transition-shadow focus-within:shadow-[0_0_0_4px_rgba(233,183,176,.35)]"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={done ? "Thank you! ✨" : "Enter your email"}
                className="w-full bg-transparent text-[11px] text-plum outline-none placeholder:text-plum/50"
              />
              <button
                aria-label="Subscribe"
                className="nl-btn flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine text-white transition-colors hover:bg-[#a33243]"
              >
                <ArrowRight width={14} height={14} />
              </button>
            </form>
          </div>
        </div>

        <p className="mt-10 text-center text-[10px] tracking-wide text-white/40">
          © 2026 DreamDécor. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

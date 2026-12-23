import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./icons";
import Magnetic from "./Magnetic";
import type { PageKey } from "../pages/StorePages";

const links: { label: string; href: string; page: PageKey }[] = [
  { label: "Home", href: "#top", page: "home" },
  { label: "Shop", href: "#shop", page: "shop" },
  { label: "Collections", href: "#collections", page: "collections" },
  { label: "Inspiration", href: "#inspiration", page: "inspiration" },
  { label: "About", href: "#about", page: "about" },
];

export default function Navbar({
  cartCount,
  wishCount,
  activePage,
}: {
  cartCount: number;
  wishCount: number;
  activePage: PageKey;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const root = useRef<HTMLElement>(null);
  const badge = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-item", {
        y: -30,
        opacity: 0,
        duration: 1,
        stagger: 0.07,
        ease: "power3.out",
        delay: 2.1,
      });
    }, root);
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    gsap.fromTo(badge.current, { scale: 2.2 }, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" });
    gsap.fromTo("#cart-icon", { rotate: -18 }, { rotate: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
  }, [cartCount]);

  return (
    <header
      ref={root}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#3b1a2a]/70 py-3 shadow-[0_10px_40px_-10px_rgba(40,10,25,.5)] backdrop-blur-xl" : "py-5"
      }`}
    >
      <nav className="mx-auto grid max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center px-6 text-white lg:px-10">
        <a href="#top" className="nav-item font-display text-[28px] leading-none tracking-tight">
          DreamDécor<sup className="ml-0.5 text-[10px] align-super opacity-80">°</sup>
        </a>

        <ul className="hidden items-center gap-10 text-[12px] font-medium tracking-wide lg:flex">
          {links.map((link) => (
            <li key={link.page} className="nav-item">
              <a
                href={link.href}
                className={`nav-link py-1 ${activePage === link.page ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="lg:hidden" />

        <div className="flex items-center justify-end gap-4">
          <div className="nav-item flex items-center">
            <input
              placeholder="Search décor…"
              className={`rounded-full bg-white/15 text-xs text-white outline-none backdrop-blur placeholder:text-white/70 transition-all duration-500 ${
                search ? "mr-2 w-36 px-3 py-1.5 opacity-100" : "w-0 px-0 py-1.5 opacity-0"
              }`}
            />
            <button aria-label="Search" onClick={() => setSearch((s) => !s)} className="transition hover:scale-110">
              <SearchIcon width={18} height={18} />
            </button>
          </div>
          <div className="nav-item relative">
            <Magnetic strength={0.5}>
              <button aria-label="Wishlist" className="block transition hover:scale-110 hover:text-rose">
                <HeartIcon width={18} height={18} />
              </button>
            </Magnetic>
            {wishCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose text-[8px] font-bold text-wine-dark">
                {wishCount}
              </span>
            )}
          </div>
          <div className="nav-item relative">
            <Magnetic strength={0.5}>
              <button id="cart-icon" aria-label="Cart" className="block transition hover:scale-110 hover:text-rose">
                <BagIcon width={19} height={19} />
              </button>
            </Magnetic>
            <span
              ref={badge}
              className="absolute -right-2.5 -top-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[8px] font-bold text-wine-dark"
            >
              {cartCount}
            </span>
          </div>
          <div className="nav-item hidden h-3 w-4 overflow-hidden rounded-[2px] ring-1 ring-white/40 sm:block" aria-label="Language">
            <div className="h-1/3 bg-[#d9435b]" />
            <div className="h-1/3 bg-white" />
            <div className="h-1/3 bg-[#3b5bd9]" />
          </div>
          <button aria-label="Menu" className="nav-item lg:hidden" onClick={() => setOpen((o) => !o)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden bg-[#3b1a2a]/90 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "mt-3 max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4 text-white">
          {links.map((link) => (
            <li key={link.page}>
              <a
                href={link.href}
                onClick={() => {
                  setOpen(false);
                }}
                className={`block rounded-lg px-3 py-2 text-sm transition hover:bg-white/10 ${activePage === link.page ? "bg-white/10" : ""}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

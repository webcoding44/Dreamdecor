import { useCallback, useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "./lib/gsap";
import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Lookbook from "./components/Lookbook";
import Featured from "./components/Featured";
import Atmosphere from "./components/Atmosphere";
import Footer from "./components/Footer";
import { StorePage, type PageKey } from "./pages/StorePages";

function pageFromHash(): PageKey | null {
  const route = window.location.hash.slice(1);
  if (!route || route === "top") return "home";
  if (route === "shop" || route === "collections" || route === "inspiration" || route === "about") return route;
  return null;
}

export default function App() {
  const [cart, setCart] = useState(2);
  const [wish, setWish] = useState(0);
  const [page, setPage] = useState<PageKey>(() => pageFromHash() ?? "home");

  useEffect(() => {
    gsap.fromTo(
      ".progress",
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      },
    );
    const t = setTimeout(() => ScrollTrigger.refresh(), 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = pageFromHash();
      if (nextPage) setPage(nextPage);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(refresh);
  }, [page]);

  const addToCart = useCallback((from: HTMLElement) => {
    const target = document.getElementById("cart-icon");
    const a = from.getBoundingClientRect();
    const dot = document.createElement("div");
    dot.style.cssText = `position:fixed;z-index:200;left:${a.left + a.width / 2 - 8}px;top:${
      a.top + a.height / 2 - 8
    }px;width:16px;height:16px;border-radius:999px;background:radial-gradient(circle,#fff,#e9b7b0);box-shadow:0 0 20px 6px rgba(233,183,176,.8);pointer-events:none`;
    document.body.appendChild(dot);
    if (!target) {
      dot.remove();
      setCart((c) => c + 1);
      return;
    }
    const b = target.getBoundingClientRect();
    gsap
      .timeline({
        onComplete: () => {
          dot.remove();
          setCart((c) => c + 1);
        },
      })
      .to(dot, { y: -80, duration: 0.3, ease: "power2.out" })
      .to(dot, {
        x: b.left + b.width / 2 - (a.left + a.width / 2),
        y: b.top + b.height / 2 - (a.top + a.height / 2),
        scale: 0.4,
        duration: 0.8,
        ease: "power3.in",
      });
  }, []);

  return (
    <div className="relative">
      <Loader />
      <Cursor />
      <div className="progress fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#e9b7b0] via-[#c99a52] to-[#a33243]" />
      <Navbar cartCount={cart} wishCount={wish} activePage={page} />
      {page === "home" ? (
        <main>
          <Hero />
          <Categories />
          <Lookbook />
          <Featured onAdd={addToCart} onWish={(l) => setWish((w) => Math.max(0, w + (l ? 1 : -1)))} />
          <Atmosphere />
        </main>
      ) : (
        <StorePage
          key={page}
          page={page}
          onAdd={addToCart}
          onWish={(l) => setWish((w) => Math.max(0, w + (l ? 1 : -1)))}
        />
      )}
      <Footer />
    </div>
  );
}

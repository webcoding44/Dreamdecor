import { useState, type ReactNode } from "react";
import artistic from "../assets/artistic.jpg";
import atmosphere from "../assets/atmosphere.jpg";
import bold from "../assets/bold.jpg";
import calm from "../assets/calm.jpg";
import hero from "../assets/hero.jpg";
import lookbook from "../assets/lookbook.jpg";
import natural from "../assets/natural.jpg";
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";
import { ArrowRight, BagIcon, HeartIcon, StarIcon } from "../components/icons";

export type PageKey = "home" | "shop" | "collections" | "inspiration" | "about";

const products = [
  { id: 11, name: "Orbit Sculpture", category: "Objects", price: 129, rating: "4.8", image: p1, tag: "Bestseller", description: "A sculptural focal point for a shelf, console, or bedside table." },
  { id: 12, name: "Cloud Table Lamp", category: "Lighting", price: 89, rating: "4.7", image: p2, tag: "New", description: "Soft, diffused light with a playful silhouette for quiet evenings." },
  { id: 13, name: "Wavy Ceramic Vase", category: "Objects", price: 99, rating: "4.8", image: p3, tag: "Hand-finished", description: "A tactile ceramic accent, lovely with stems or on its own." },
  { id: 14, name: "Aura Glass Lamp", category: "Lighting", price: 149, rating: "4.9", image: p4, tag: "Bestseller", description: "A warm glass glow that makes a favorite corner feel complete." },
];

const pageImages = [calm, bold, artistic, natural];

const collections = [
  {
    number: "01",
    title: "Soft stillness",
    mood: "CALM · NATURAL TEXTURES",
    image: calm,
    note: "A slower kind of beautiful.",
    description: "A gentle, grounded palette for rooms that invite you to pause.",
    palette: "Warm ivory · muted clay · soft sage",
    layers: ["Start with natural textures", "Add one rounded sculptural form", "Finish with a soft pool of light"],
  },
  {
    number: "02",
    title: "Afterglow",
    mood: "BOLD · WARM ACCENTS",
    image: bold,
    note: "Color with a little courage.",
    description: "Deep berry tones and expressive shapes bring energy without overwhelming a room.",
    palette: "Berry · blush · antique gold",
    layers: ["Choose one confident color", "Balance it with a quiet neutral", "Repeat the accent in two small details"],
  },
  {
    number: "03",
    title: "Modern muse",
    mood: "ARTISTIC · COLLECTED",
    image: artistic,
    note: "For a home that tells stories.",
    description: "An artful mix of unexpected silhouettes and pieces that feel collected over time.",
    palette: "Dusty blue · warm white · natural wood",
    layers: ["Mix one organic and one geometric shape", "Leave breathing room between objects", "Let one personal piece lead"],
  },
];

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? "text-rose" : "text-wine/75"}`}>
      {children}
    </p>
  );
}

function ShopPage({
  onAdd,
  onWish,
}: {
  onAdd: (el: HTMLElement) => void;
  onWish: (liked: boolean) => void;
}) {
  const [category, setCategory] = useState("All pieces");
  const [liked, setLiked] = useState<number[]>([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const categories = ["All pieces", "Objects", "Lighting"];
  const visibleProducts = products
    .filter((product) => category === "All pieces" || product.category === category)
    .filter((product) => product.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      return 0;
    });

  const toggleWish = (id: number) => {
    const isLiked = liked.includes(id);
    setLiked((current) => (isLiked ? current.filter((item) => item !== id) : [...current, id]));
    onWish(!isLiked);
  };

  return (
    <main className="min-h-screen bg-cream pb-20 pt-24">
      <section className="relative mx-auto max-w-[1320px] overflow-hidden px-6 lg:px-10">
        <div className="relative flex min-h-[360px] items-center overflow-hidden rounded-[28px] bg-plum px-7 py-12 md:min-h-[420px] md:px-14">
          <img src={atmosphere} alt="Warm, artfully styled living room" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#321526]/90 via-[#321526]/55 to-transparent" />
          <div className="page-reveal relative z-10 max-w-[490px] text-white">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-rose">The DreamDécor edit</p>
            <h1 className="font-display text-[clamp(48px,7vw,78px)] leading-[0.94]">
              Little details.
              <br />
              Lasting magic.
            </h1>
            <p className="mt-5 max-w-[330px] text-[13px] leading-relaxed text-white/80">
              Thoughtful pieces for the corners, rituals, and moments that make a house feel like yours.
            </p>
            <a href="#products" className="btn-sweep mt-7 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[11px] font-semibold text-plum">
              Explore the edit <ArrowRight className="arrow" width={14} height={14} />
            </a>
          </div>
          <span className="absolute bottom-8 right-8 hidden font-display text-6xl text-white/70 md:block">01 — 04</span>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-[1180px] px-6 pt-16">
        <div className="page-reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Find your finishing touch</Eyebrow>
            <h2 className="font-display text-[clamp(38px,5vw,56px)] leading-none text-plum">Shop the collection</h2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter products">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-full border px-4 py-2 text-[11px] transition-colors ${
                  category === item
                    ? "border-wine bg-wine text-white"
                    : "border-plum/20 text-plum/70 hover:border-wine hover:text-wine"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 border-y border-plum/10 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-plum/60" aria-live="polite">
            Showing <span className="font-semibold text-plum">{visibleProducts.length}</span> of {products.length} considered pieces
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-full border border-plum/15 bg-white/60 px-4 py-2 text-[11px] text-plum/55">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the collection"
                className="w-full bg-transparent text-plum outline-none placeholder:text-plum/45 sm:w-44"
              />
            </label>
            <label className="flex items-center gap-2 rounded-full border border-plum/15 bg-white/60 px-4 py-2 text-[11px] text-plum/60">
              <span>Sort by</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Sort products"
                className="bg-transparent font-medium text-plum outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <article key={product.id} className="page-reveal group overflow-hidden rounded-2xl bg-[#f4e2da] shadow-[0_15px_40px_-20px_rgba(120,60,60,.4)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_50px_-20px_rgba(120,40,60,.45)]">
              <div className="relative aspect-[1.05] overflow-hidden">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-wine backdrop-blur">
                  {product.tag}
                </span>
                <button
                  type="button"
                  aria-label={`${liked.includes(product.id) ? "Remove" : "Add"} ${product.name} ${liked.includes(product.id) ? "from" : "to"} wishlist`}
                  onClick={() => toggleWish(product.id)}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-plum backdrop-blur transition hover:scale-110 hover:text-wine"
                >
                  <HeartIcon width={15} height={15} className={liked.includes(product.id) ? "fill-[#c0283f] text-[#c0283f]" : ""} />
                </button>
              </div>
              <div className="flex items-end justify-between px-4 py-4">
                <div>
                  <h3 className="text-[12px] font-semibold text-plum">{product.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[10px] text-plum/65">
                    <StarIcon className="text-[#d39b41]" /> {product.rating} · ${product.price}
                  </p>
                  <p className="mt-2 max-w-[210px] text-[10px] leading-relaxed text-plum/60">{product.description}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Add ${product.name} to cart`}
                  onClick={(event) => onAdd(event.currentTarget)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-wine text-white transition hover:rotate-[-8deg] hover:bg-[#a33243]"
                >
                  <BagIcon width={15} height={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
        {visibleProducts.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-plum/25 px-6 py-10 text-center">
            <p className="font-display text-3xl text-plum">No pieces found</p>
            <p className="mt-2 text-[11px] text-plum/60">Try another name or clear the current filters.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All pieces");
                setQuery("");
              }}
              className="mt-4 rounded-full bg-wine px-5 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#a33243]"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="mx-auto mt-16 max-w-[1180px] px-6">
        <div className="grid gap-4 rounded-2xl bg-[#efe0d8] p-6 sm:grid-cols-3 md:p-8">
          {[
            ["Complimentary delivery", "On orders over $99"],
            ["30 days to decide", "Easy returns on eligible pieces"],
            ["Need a second opinion?", "Use the Inspiration page for styling ideas"],
          ].map(([title, detail]) => (
            <div key={title} className="border-b border-plum/10 pb-4 last:border-0 last:pb-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4 sm:last:border-0">
              <p className="font-display text-2xl text-plum">{title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-plum/65">{detail}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function CollectionsPage() {
  const [selected, setSelected] = useState(collections[0]);

  return (
    <main className="min-h-screen bg-cream pb-20 pt-24">
      <section className="mx-auto max-w-[1180px] px-6 text-center">
        <div className="page-reveal">
          <Eyebrow>Made to live beautifully</Eyebrow>
          <h1 className="font-display text-[clamp(48px,7vw,82px)] leading-[0.94] text-plum">
            Collections with
            <br />
            a point of view
          </h1>
          <p className="mx-auto mt-5 max-w-[430px] text-[13px] leading-relaxed text-plum/70">
            Gathered by feeling, not by rules. Find a world that feels like yours, then make it your own.
          </p>
        </div>

        <div className="mt-12 grid gap-5 text-left md:grid-cols-3">
          {collections.map((collection) => (
            <article key={collection.number} className="page-reveal group">
              <button
                type="button"
                aria-pressed={selected.number === collection.number}
                onClick={() => setSelected(collection)}
                className={`relative block aspect-[0.83] w-full overflow-hidden rounded-t-full rounded-b-2xl bg-blush text-left ring-offset-4 transition ${
                  selected.number === collection.number ? "ring-2 ring-wine" : "hover:ring-1 hover:ring-wine/50"
                }`}
              >
                <img src={collection.image} alt={`${collection.title} collection`} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#281321]/75 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 text-[10px] tracking-[0.25em] text-white/80">{collection.number} / 03</span>
                <div className="absolute inset-x-6 bottom-7 text-white">
                  <p className="mb-2 text-[9px] font-medium tracking-[0.22em] text-white/75">{collection.mood}</p>
                  <h2 className="font-display text-4xl">{collection.title}</h2>
                  <p className="mt-2 text-[11px] text-white/80">{collection.note}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider">
                    View collection notes <ArrowRight width={13} height={13} />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-[1180px] px-6">
        <div className="grid gap-8 rounded-[28px] bg-[#efe0d8] p-7 md:grid-cols-[0.8fr_1.2fr] md:p-10">
          <div>
            <Eyebrow>Selected collection · {selected.number}</Eyebrow>
            <h2 className="font-display text-4xl text-plum">{selected.title}</h2>
            <p className="mt-3 max-w-[340px] text-[12px] leading-relaxed text-plum/70">{selected.description}</p>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-wine">Palette</p>
            <p className="mt-1 text-[12px] text-plum/75">{selected.palette}</p>
            <a href="#shop" className="btn-sweep mt-6 inline-flex items-center gap-3 rounded-full bg-wine px-5 py-3 text-[11px] font-semibold text-white">
              Shop the pieces <ArrowRight className="arrow" width={14} height={14} />
            </a>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum/60">How to build the look</p>
            <ol className="space-y-3">
              {selected.layers.map((layer, index) => (
                <li key={layer} className="flex items-center gap-4 border-b border-plum/10 pb-3 text-[12px] text-plum/75 last:border-0">
                  <span className="font-display text-2xl text-wine/70">0{index + 1}</span>
                  {layer}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1180px] px-6">
        <div className="page-reveal grid overflow-hidden rounded-[28px] bg-[#ead3ca] md:grid-cols-[1.1fr_0.9fr]">
          <img src={lookbook} alt="A thoughtfully curated DreamDécor interior" className="h-[300px] w-full object-cover md:h-[360px]" />
          <div className="flex flex-col items-start justify-center p-8 md:p-12">
            <Eyebrow>One-of-a-kind combinations</Eyebrow>
            <h2 className="font-display text-4xl leading-[1.02] text-plum md:text-5xl">A room is a story. Start yours.</h2>
            <p className="mt-4 max-w-[330px] text-[12px] leading-relaxed text-plum/70">
              Layer sculptural shapes, soft light, and pieces collected over time for a space that feels unmistakably you.
            </p>
            <a href="#inspiration" className="btn-sweep mt-6 inline-flex items-center gap-3 rounded-full bg-wine px-5 py-3 text-[11px] font-semibold text-white">
              Find inspiration <ArrowRight className="arrow" width={14} height={14} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function InspirationPage() {
  const ideas = [
    {
      index: "01",
      title: "Let the light linger",
      copy: "Choose a warm pool of light for the places where you unwind.",
      image: pageImages[0],
      label: "A softer evening",
      steps: ["Place a lamp near the seat you use most.", "Use a warm bulb and let nearby surfaces reflect its glow.", "Keep one brighter task light for reading or making things."],
    },
    {
      index: "02",
      title: "Make room for contrast",
      copy: "Pair organic lines with one unexpected shape or vivid accent.",
      image: pageImages[1],
      label: "A confident detail",
      steps: ["Choose one accent color you genuinely enjoy.", "Repeat it in two small places to make the room feel intentional.", "Balance it with a quieter neutral and natural texture."],
    },
    {
      index: "03",
      title: "Collect, don't clutter",
      copy: "Give your favorite objects space to breathe and be noticed.",
      image: pageImages[3],
      label: "A natural rhythm",
      steps: ["Group objects in odd numbers and vary their heights.", "Leave a little negative space around the group.", "Rotate one piece seasonally instead of adding more."],
    },
  ];

  return (
    <main className="min-h-screen bg-cream pb-20 pt-24">
      <section className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="relative grid min-h-[430px] overflow-hidden rounded-[28px] bg-plum md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative z-10 flex flex-col justify-center px-7 py-12 text-white md:px-14">
            <div className="page-reveal">
              <Eyebrow light>Notes for a more personal home</Eyebrow>
              <h1 className="font-display text-[clamp(48px,6vw,72px)] leading-[0.95]">
                Inspiration
                <br />
                lives here.
              </h1>
              <p className="mt-5 max-w-[330px] text-[12px] leading-relaxed text-white/75">
                Small ideas, thoughtful pairings, and fresh ways to see the space you already love.
              </p>
              <a href="#journal" className="btn-sweep mt-7 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[11px] font-semibold text-plum">
                Read the journal <ArrowRight className="arrow" width={14} height={14} />
              </a>
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <img src={hero} alt="A dreamlike room filled with warm light" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#321526]/60 to-transparent md:from-[#321526]/15" />
            <span className="absolute bottom-6 right-7 font-display text-2xl italic text-white/85">Make space for wonder.</span>
          </div>
        </div>
      </section>

      <section id="journal" className="mx-auto max-w-[1180px] px-6 pt-16">
        <div className="page-reveal flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>The little things make a home</Eyebrow>
            <h2 className="font-display text-[clamp(38px,5vw,56px)] leading-none text-plum">Ideas to live with</h2>
          </div>
          <a href="#collections" className="inline-flex items-center gap-2 text-[11px] font-semibold text-wine transition hover:gap-3">
            Browse collections <ArrowRight width={14} height={14} />
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ideas.map((idea) => (
            <article key={idea.index} className="page-reveal group">
              <div className="relative aspect-[1.12] overflow-hidden rounded-2xl bg-blush">
                <img src={idea.image} alt={idea.label} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-plum">{idea.label}</span>
              </div>
              <div className="flex gap-4 pt-4">
                <span className="pt-1 font-display text-2xl text-wine/70">{idea.index}</span>
                <div>
                  <h3 className="font-display text-[26px] leading-tight text-plum">{idea.title}</h3>
                  <p className="mt-2 max-w-[290px] text-[11px] leading-relaxed text-plum/65">{idea.copy}</p>
                  <details className="mt-4 border-t border-plum/10 pt-3">
                    <summary className="cursor-pointer text-[10px] font-semibold uppercase tracking-wider text-wine">
                      Try it in your space
                    </summary>
                    <ol className="mt-3 space-y-2 text-[11px] leading-relaxed text-plum/70">
                      {idea.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </details>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1180px] px-6">
        <div className="page-reveal relative overflow-hidden rounded-[28px] bg-[#4a1a26] px-7 py-12 text-center text-white md:px-16 md:py-16">
          <img src={atmosphere} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-[#3b1a2a]/55" />
          <div className="relative mx-auto max-w-[560px]">
            <Eyebrow light>Make it your own</Eyebrow>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">Your next favorite corner is waiting.</h2>
            <a href="#shop" className="btn-sweep mt-6 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[11px] font-semibold text-plum">
              Find your pieces <ArrowRight className="arrow" width={14} height={14} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  const values = [
    { number: "01", title: "Made to mean more", text: "We look for pieces with a point of view—objects that feel considered, not simply collected." },
    { number: "02", title: "Beauty with a lighter touch", text: "We favor enduring materials, thoughtful makers, and design you'll want to live with for years." },
    { number: "03", title: "A home, your way", text: "There is no single right way to make a space yours. We are here for the personal details." },
  ];

  return (
    <main className="min-h-screen bg-cream pb-20 pt-24">
      <section className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="relative flex min-h-[390px] items-end overflow-hidden rounded-[28px] bg-plum p-7 md:min-h-[460px] md:p-14">
          <img src={artistic} alt="An expressive, artful home interior" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#291321]/90 via-[#291321]/35 to-transparent" />
          <div className="page-reveal relative z-10 max-w-[620px] text-white">
            <Eyebrow light>A little about us</Eyebrow>
            <h1 className="font-display text-[clamp(50px,7vw,86px)] leading-[0.92]">Home should feel like you.</h1>
            <p className="mt-5 max-w-[380px] text-[13px] leading-relaxed text-white/80">
              DreamDécor began with a simple idea: the objects around us can make everyday life feel a little more extraordinary.
            </p>
          </div>
          <span className="absolute right-8 top-8 font-display text-5xl italic text-white/70">Since day one</span>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1180px] items-center gap-10 px-6 pt-16 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div className="page-reveal relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[180px_180px_20px_20px] border border-[#d9b5a8]" />
          <img src={lookbook} alt="A DreamDécor space styled with care" className="relative aspect-[0.88] w-full rounded-[180px_180px_20px_20px] object-cover" />
          <span className="absolute -bottom-5 -right-4 rounded-full bg-white px-5 py-3 font-display text-xl italic text-wine shadow-lg">A home in full bloom</span>
        </div>
        <div className="page-reveal py-5">
          <Eyebrow>Our point of view</Eyebrow>
          <h2 className="font-display text-[clamp(40px,5vw,62px)] leading-[0.98] text-plum">
            More than objects.
            <br />
            A feeling.
          </h2>
          <p className="mt-6 text-[13px] leading-[1.9] text-plum/75">
            We believe a beautiful home is never about having more. It is about finding the details that make you pause: the shape of a favorite vase, the warmth of evening light, the quiet joy of a room that feels unmistakably yours.
          </p>
          <p className="mt-4 text-[13px] leading-[1.9] text-plum/75">
            So we bring together expressive design, a thoughtful eye, and the little unexpected touches that turn everyday spaces into personal dreamscapes.
          </p>
          <a href="#collections" className="btn-sweep mt-7 inline-flex items-center gap-3 rounded-full bg-wine px-5 py-3 text-[11px] font-semibold text-white">
            Explore our collections <ArrowRight className="arrow" width={14} height={14} />
          </a>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1180px] px-6">
        <div className="page-reveal border-y border-plum/15 py-8">
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            {[
              ["Thoughtful", "curated pieces"],
              ["Independent", "design perspective"],
              ["Everyday", "made extraordinary"],
              ["Always", "uniquely yours"],
            ].map(([title, detail]) => (
              <div key={title}>
                <p className="font-display text-2xl text-wine md:text-3xl">{title}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-plum/55">{detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <article key={value.number} className="page-reveal border-t border-plum/20 pt-5">
              <span className="text-[10px] tracking-[0.2em] text-wine">{value.number}</span>
              <h3 className="mt-4 font-display text-3xl text-plum">{value.title}</h3>
              <p className="mt-3 text-[11px] leading-relaxed text-plum/65">{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[860px] px-6">
        <div className="page-reveal text-center">
          <Eyebrow>A few things people ask</Eyebrow>
          <h2 className="font-display text-[clamp(38px,5vw,54px)] leading-none text-plum">Good to know</h2>
        </div>
        <div className="mt-8 divide-y divide-plum/15 border-y border-plum/15">
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[13px] font-semibold text-plum">
              <span>When is shipping complimentary?</span>
              <span className="font-display text-2xl text-wine transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-[650px] text-[12px] leading-relaxed text-plum/65">
              Standard shipping is complimentary on orders over $99. Any delivery cost for smaller orders is shown before checkout.
            </p>
          </details>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[13px] font-semibold text-plum">
              <span>Can I change my mind after an order arrives?</span>
              <span className="font-display text-2xl text-wine transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-[650px] text-[12px] leading-relaxed text-plum/65">
              Eligible pieces can be returned within 30 days. Keep the original packaging until you are sure the piece has found its place.
            </p>
          </details>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[13px] font-semibold text-plum">
              <span>How do I choose pieces that work together?</span>
              <span className="font-display text-2xl text-wine transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-[650px] text-[12px] leading-relaxed text-plum/65">
              Start with one feeling or color, then build contrast with shape and texture. Our Collections and Inspiration pages offer practical starting points.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}

export function StorePage({
  page,
  onAdd,
  onWish,
}: {
  page: Exclude<PageKey, "home">;
  onAdd: (el: HTMLElement) => void;
  onWish: (liked: boolean) => void;
}) {
  if (page === "shop") return <ShopPage onAdd={onAdd} onWish={onWish} />;
  if (page === "collections") return <CollectionsPage />;
  if (page === "inspiration") return <InspirationPage />;
  return <AboutPage />;
}

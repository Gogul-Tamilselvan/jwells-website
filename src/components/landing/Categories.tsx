import { SectionHeading } from "./SectionHeading";
import necklaces from "@/assets/cat-necklaces.jpg";
import earrings from "@/assets/cat-earrings.jpg";
import rings from "@/assets/cat-rings.jpg";
import bangles from "@/assets/cat-bangles.jpg";
import bridal from "@/assets/cat-bridal.jpg";
import diamond from "@/assets/cat-diamond.jpg";
import temple from "@/assets/cat-temple.jpg";
import daily from "@/assets/cat-daily.jpg";

const featured = { name: "Necklaces", img: necklaces, index: 1 };

const grid = [
  { name: "Earrings", img: earrings, index: 2 },
  { name: "Rings", img: rings, index: 3 },
  { name: "Bangles", img: bangles, index: 4 },
  { name: "Bridal Collection", img: bridal, index: 5 },
  { name: "Diamond Edit", img: diamond, index: 6 },
  { name: "Temple Jewellery", img: temple, index: 7 },
];

const bottom = { name: "Daily Wear", img: daily, index: 8 };

function CategoryCard({
  name, img, index, className = "",
}: { name: string; img: string; index: number; className?: string }) {
  return (
    <a href="#"
       className={`group relative block overflow-hidden rounded-[2px] bg-cream ${className}`}>
      <img src={img} alt={name} loading="lazy" width={800} height={1000}
           className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent transition-opacity group-hover:from-foreground/85" />
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/0 to-[var(--gold)]/0 transition-all group-hover:from-[var(--gold)]/15" />
      <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/70">0{index}</p>
        <h3 className="mt-1.5 font-display text-xl text-ivory lg:text-2xl">{name}</h3>
        <span className="mt-2.5 inline-block h-px w-0 bg-[var(--gold)] transition-all duration-700 group-hover:w-10" />
      </div>
      <div className="pointer-events-none absolute inset-3 border border-ivory/0 transition-all duration-500 group-hover:border-[var(--gold)]/60" />
    </a>
  );
}

export function Categories() {
  return (
    <section id="categories" className="bg-ivory px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="The House"
          title={<>Curated <em className="italic text-gold-shimmer">Collections</em></>}
          description="Eight worlds of craftsmanship. From the heirloom polki of Jaipur to the quiet brilliance of solitaires, every piece is its own story."
        />

        {/* ── Desktop: left tall card + right 2×3 grid ── */}
        <div className="mt-16 hidden lg:flex lg:gap-5">
          {/* Left — tall featured card, stretches to match right panel */}
          <CategoryCard
            {...featured}
            className="w-[38%] shrink-0 self-stretch"
          />

          {/* Right — 2 columns × 3 rows */}
          <div className="flex flex-1 flex-col gap-5">
            <div className="grid grid-cols-2 gap-5">
              {grid.slice(0, 2).map((it) => (
                <CategoryCard key={it.name} {...it} className="h-[260px]" />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-5">
              {grid.slice(2, 4).map((it) => (
                <CategoryCard key={it.name} {...it} className="h-[260px]" />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-5">
              {grid.slice(4, 6).map((it) => (
                <CategoryCard key={it.name} {...it} className="h-[260px]" />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom full-width card (desktop) */}
        <div className="mt-5 hidden lg:block">
          <CategoryCard {...bottom} className="h-[260px] w-full" />
        </div>

        {/* ── Mobile: simple 2-column grid ── */}
        <div className="mt-12 grid grid-cols-2 gap-3 lg:hidden">
          <CategoryCard {...featured} className="col-span-2 h-[320px]" />
          {grid.map((it) => (
            <CategoryCard key={it.name} {...it} className="h-[200px]" />
          ))}
          <CategoryCard {...bottom} className="col-span-2 h-[200px]" />
        </div>
      </div>
    </section>
  );
}

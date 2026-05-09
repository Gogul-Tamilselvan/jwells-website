import { SectionHeading } from "./SectionHeading";
import necklaces from "@/assets/cat-necklaces.jpg";
import earrings from "@/assets/cat-earrings.jpg";
import rings from "@/assets/cat-rings.jpg";
import bangles from "@/assets/cat-bangles.jpg";
import bridal from "@/assets/cat-bridal.jpg";
import diamond from "@/assets/cat-diamond.jpg";
import temple from "@/assets/cat-temple.jpg";
import daily from "@/assets/cat-daily.jpg";

const items = [
  { name: "Necklaces", img: necklaces, span: "lg:col-span-2 lg:row-span-2", h: "h-[520px]" },
  { name: "Earrings", img: earrings, h: "h-[250px]" },
  { name: "Rings", img: rings, h: "h-[250px]" },
  { name: "Bangles", img: bangles, h: "h-[250px]" },
  { name: "Bridal Collection", img: bridal, h: "h-[250px]" },
  { name: "Diamond Edit", img: diamond, h: "h-[250px]" },
  { name: "Temple Jewellery", img: temple, h: "h-[250px]" },
  { name: "Daily Wear", img: daily, h: "h-[250px]" },
];

export function Categories() {
  return (
    <section id="categories" className="bg-ivory px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="The House"
          title={<>Curated <em className="italic text-gold-shimmer">Collections</em></>}
          description="Eight worlds of craftsmanship. From the heirloom polki of Jaipur to the quiet brilliance of solitaires, every piece is its own story."
        />

        <div className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {items.map((it, i) => (
            <a key={it.name} href="#"
               className={`group relative block overflow-hidden rounded-[2px] bg-cream ${it.span ?? ""} ${it.span ? "lg:h-auto" : it.h}`}
               style={{ minHeight: it.span ? 520 : undefined }}>
              <img src={it.img} alt={it.name} loading="lazy"
                   width={800} height={1000}
                   className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent transition-opacity group-hover:from-foreground/85" />
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/0 to-[var(--gold)]/0 transition-all group-hover:from-[var(--gold)]/15" />
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-7">
                <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/70">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl text-ivory lg:text-3xl">{it.name}</h3>
                <span className="mt-3 inline-block h-px w-0 bg-[var(--gold)] transition-all duration-700 group-hover:w-12" />
              </div>
              <div className="pointer-events-none absolute inset-3 border border-ivory/0 transition-all duration-500 group-hover:border-[var(--gold)]/60" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "./SectionHeading";
import { ProductCard } from "./ProductCard";
import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";

const products = [
  { name: "Solene Solitaire Pendant", price: "₹ 1,24,500", img: p1, tag: "New" },
  { name: "Roopa Pearl Jhumkas", price: "₹ 86,200", img: p2, tag: "New" },
  { name: "Aurelle Halo Ring", price: "₹ 2,18,000", img: p3 },
  { name: "Saanvi Tennis Bracelet", price: "₹ 3,45,000", img: p4, tag: "Limited" },
];

export function NewArrivals() {
  return (
    <section className="bg-cream px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Just Landed"
            title={<>New <em className="italic text-gold-shimmer">Arrivals</em></>}
            description="Pieces fresh from the atelier — for the season of celebrations ahead."
          />
          <a href="#" className="self-start text-[11px] uppercase tracking-[0.3em] text-foreground hover:text-[var(--gold-deep)] lg:self-auto lg:pb-1">
            View all →
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {products.map((p) => <ProductCard key={p.name} p={p} />)}
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "./SectionHeading";
import { ProductCard } from "./ProductCard";
import p1 from "@/assets/prod-2.jpg";
import p2 from "@/assets/prod-3.jpg";
import p3 from "@/assets/prod-1.jpg";
import p4 from "@/assets/prod-4.jpg";
import p5 from "@/assets/cat-temple.jpg";
import p6 from "@/assets/cat-necklaces.jpg";

const items = [
  { name: "Pearl Cascade Jhumkas", price: "₹ 86,200", img: p1 },
  { name: "Halo Bloom Ring", price: "₹ 2,18,000", img: p2 },
  { name: "Solene Pendant", price: "₹ 1,24,500", img: p3 },
  { name: "Saanvi Bracelet", price: "₹ 3,45,000", img: p4 },
  { name: "Devi Temple Set", price: "₹ 5,90,000", img: p5, tag: "Heritage" },
  { name: "Roopa Ruby Choker", price: "₹ 7,25,000", img: p6, tag: "Bestseller" },
];

export function BestSellers() {
  return (
    <section className="bg-ivory px-0 py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <SectionHeading
          eyebrow="Most Loved"
          title={<>Our <em className="italic text-gold-shimmer">Best Sellers</em></>}
          description="The pieces our women keep coming back to — heirloom favourites, chosen by you."
        />
      </div>

      <div className="mt-14 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-6 px-6 lg:px-12">
          {items.map((p) => (
            <div key={p.name} className="w-[280px] shrink-0 lg:w-[320px]">
              <ProductCard p={p} />
            </div>
          ))}
          <div className="w-2 shrink-0" />
        </div>
      </div>
    </section>
  );
}

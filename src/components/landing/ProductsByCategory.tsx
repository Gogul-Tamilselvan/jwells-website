import { useState, useEffect } from "react";
import { SectionHeading } from "./SectionHeading";
import { ProductCard } from "./ProductCard";

import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";
import catNecklaces from "@/assets/cat-necklaces.jpg";
import catEarrings from "@/assets/cat-earrings.jpg";
import catRings from "@/assets/cat-rings.jpg";
import catBangles from "@/assets/cat-bangles.jpg";
import catBridal from "@/assets/cat-bridal.jpg";
import catDiamond from "@/assets/cat-diamond.jpg";
import catTemple from "@/assets/cat-temple.jpg";
import catDaily from "@/assets/cat-daily.jpg";

type Product = {
  name: string;
  price: string;
  img: string;
  tag?: string;
  category: string;
};

const ALL = "All";

const products: Product[] = [
  // Necklaces
  { name: "Maharani Polki Necklace", price: "₹ 4,85,000", img: catNecklaces, tag: "Heritage", category: "Necklaces" },
  { name: "Roopa Ruby Choker",       price: "₹ 7,25,000", img: p3,           tag: "Bestseller", category: "Necklaces" },
  { name: "Solene Solitaire Pendant",price: "₹ 1,24,500", img: p1,           tag: "New",        category: "Necklaces" },

  // Earrings
  { name: "Pearl Cascade Jhumkas",   price: "₹ 86,200",   img: p2,           tag: "New",        category: "Earrings" },
  { name: "Kundan Drop Earrings",    price: "₹ 1,42,000", img: catEarrings,                     category: "Earrings" },

  // Rings
  { name: "Aurelle Halo Ring",       price: "₹ 2,18,000", img: p3,                              category: "Rings" },
  { name: "Halo Bloom Ring",         price: "₹ 2,18,000", img: catRings,     tag: "New",        category: "Rings" },

  // Bangles
  { name: "Saanvi Tennis Bracelet",  price: "₹ 3,45,000", img: p4,           tag: "Limited",    category: "Bangles" },
  { name: "Classic Gold Bangles",    price: "₹ 1,95,000", img: catBangles,                      category: "Bangles" },

  // Bridal
  { name: "Bridal Kundan Set",       price: "₹ 12,50,000",img: catBridal,    tag: "Bridal",     category: "Bridal" },
  { name: "Polki Bridal Choker",     price: "₹ 8,75,000", img: p1,           tag: "Bridal",     category: "Bridal" },

  // Diamond
  { name: "Solene Diamond Pendant",  price: "₹ 1,24,500", img: catDiamond,   tag: "New",        category: "Diamond" },
  { name: "Halo Diamond Ring",       price: "₹ 3,60,000", img: p2,                              category: "Diamond" },

  // Temple
  { name: "Devi Temple Set",         price: "₹ 5,90,000", img: catTemple,    tag: "Heritage",   category: "Temple" },
  { name: "Lakshmi Gold Pendant",    price: "₹ 2,35,000", img: p4,                              category: "Temple" },

  // Daily Wear
  { name: "Everyday Gold Chain",     price: "₹ 68,000",   img: catDaily,     tag: "New",        category: "Daily Wear" },
  { name: "Slim Gold Bangle",        price: "₹ 45,500",   img: p3,                              category: "Daily Wear" },
];

const categories = [ALL, "Necklaces", "Earrings", "Rings", "Bangles", "Bridal", "Diamond", "Temple", "Daily Wear"];

export function ProductsByCategory() {
  const [active, setActive] = useState(ALL);

  // Listen for category selection events dispatched by the Navbar
  useEffect(() => {
    const handler = (e: Event) => {
      const category = (e as CustomEvent<string>).detail;
      if (categories.includes(category)) setActive(category);
    };
    window.addEventListener("select-category", handler);
    return () => window.removeEventListener("select-category", handler);
  }, []);

  const filtered = active === ALL ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="bg-ivory px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="The Collection"
          title={<>Shop by <em className="italic text-gold-shimmer">Category</em></>}
          description="From heirloom bridal sets to everyday gold — every piece crafted to be worn for life."
        />

        {/* Category tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-[11px] uppercase tracking-[0.25em] transition-all duration-300 ${
                active === cat
                  ? "border-[var(--gold)] bg-foreground text-ivory"
                  : "border-border bg-transparent text-charcoal/70 hover:border-[var(--gold)] hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-7">
          {filtered.map((p) => (
            <ProductCard key={p.name + p.category} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

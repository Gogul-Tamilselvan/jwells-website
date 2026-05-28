import { SectionHeading } from "./SectionHeading";
import { Instagram } from "lucide-react";
import i1 from "@/assets/insta-1.jpg";
import i2 from "@/assets/insta-2.jpg";
import i3 from "@/assets/insta-3.jpg";
import i4 from "@/assets/insta-4.jpg";
import i5 from "@/assets/cat-bridal.jpg";
import i6 from "@/assets/cat-earrings.jpg";

const items = [
  { img: i1, h: "h-[420px]" },
  { img: i2, h: "h-[280px]" },
  { img: i3, h: "h-[480px]" },
  { img: i4, h: "h-[280px]" },
  { img: i5, h: "h-[420px]" },
  { img: i6, h: "h-[340px]" },
];

export function InstagramGrid() {
  return (
    <section className="bg-cream px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="@aurelia.jewels"
          title={<>Worn by <em className="italic text-gold-shimmer">our world</em></>}
          description="Tag #InAurelia to be featured in our journal."
        />
        <div className="mt-14 columns-2 gap-4 lg:columns-3 lg:gap-5">
          {items.map((it, i) => (
            <a key={i} href="#" className="group mb-4 block break-inside-avoid overflow-hidden rounded-[2px] bg-ivory lg:mb-5">
              <div className={`relative ${it.h}`}>
                <img src={it.img} alt="Aurelia jewellery on Instagram" loading="lazy" width={800} height={1000}
                     className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-foreground/0 transition group-hover:bg-foreground/30" />
                <Instagram className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-ivory opacity-0 transition group-hover:opacity-100" strokeWidth={1.4} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

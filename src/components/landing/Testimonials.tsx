import { SectionHeading } from "./SectionHeading";
import { Star } from "lucide-react";
import t1 from "@/assets/test-1.jpg";
import t2 from "@/assets/test-2.jpg";
import t3 from "@/assets/test-3.jpg";

const reviews = [
  { name: "Ananya Mehta", city: "Mumbai", img: t1,
    quote: "My bridal set from Aurelia felt like wearing a piece of my mother's wedding day, redesigned for me. Pure heirloom magic." },
  { name: "Priya Iyer", city: "Bengaluru", img: t2,
    quote: "The polki choker is breathtaking. The detail, the weight, the way it catches light — every rupee felt right." },
  { name: "Lakshmi Rao", city: "Chennai", img: t3,
    quote: "Three generations have bought from Aurelia now. The craft and the trust have only grown deeper with time." },
];

export function Testimonials() {
  return (
    <section className="bg-ivory px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="Voices of Aurelia"
          title={<>Loved by women, <em className="italic text-gold-shimmer">worn for life</em>.</>}
        />
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="group relative rounded-[2px] bg-card p-8 transition hover:-translate-y-1"
                    style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className="absolute -top-3 left-8 font-display text-6xl leading-none text-[var(--gold)]">"</div>
              <div className="flex gap-1 text-[var(--gold)]">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />)}
              </div>
              <blockquote className="mt-5 font-display text-xl italic leading-snug text-foreground">
                "{r.quote}"
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                <img src={r.img} alt={r.name} loading="lazy" width={56} height={56}
                     className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium text-foreground">{r.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{r.city}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

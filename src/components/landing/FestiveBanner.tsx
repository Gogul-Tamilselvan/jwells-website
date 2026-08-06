import festive from "@/assets/festive-banner.jpg";
import { ArrowRight } from "lucide-react";

export function FestiveBanner() {
  return (
    <section className="bg-ivory py-20">
      <div className="relative w-full overflow-hidden">
        <div className="relative aspect-[16/9] w-full lg:aspect-[16/7]">
          <img src={festive} alt="Festive Diwali jewellery with diyas and marigolds" loading="lazy" width={1600} height={800}
               className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, oklch(0.32 0.13 18 / 0.82), oklch(0.32 0.13 18 / 0.25) 70%, transparent)" }} />
        </div>
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-12">
            <div className="p-4 sm:p-8 lg:p-16">
              <div className="max-w-lg text-ivory">
                <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--gold)]">✦ Festive · Diwali Edit</p>
                <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
                  The season of <em className="italic text-gold-shimmer">light</em>.
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/85">
                  Festive gold offers, anniversary edits, and limited-edition diya pieces — only this season.
                </p>
                <a href="#" className="group mt-7 inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-3.5 text-[12px] uppercase tracking-[0.25em] text-foreground hover:bg-[var(--gold)]">
                  Shop Festive
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

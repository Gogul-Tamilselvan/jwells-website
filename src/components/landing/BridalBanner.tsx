import banner from "@/assets/bridal-banner.jpg";
import { ArrowRight } from "lucide-react";

export function BridalBanner() {
  return (
    <section id="bridal" className="relative overflow-hidden">
      <div className="relative h-[640px] w-full lg:h-[760px]">
        <img src={banner} alt="Indian bride in heavy bridal gold jewellery at golden hour"
             loading="lazy" width={1920} height={1080}
             className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/30 to-transparent" />
      </div>

      <div className="absolute inset-0 flex items-center px-6 lg:px-20">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="max-w-xl text-ivory">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--gold)]">✦ Bridal Couture · 2025</p>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              For the bride
              <br />
              who wears <em className="italic text-gold-shimmer">heritage</em>.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/80">
              Heirloom polki, kundan, and uncut diamonds — reimagined for the bride who carries
              tradition with effortless modernity.
            </p>
            <a href="#"
               className="group mt-9 inline-flex items-center gap-3 rounded-full border border-[var(--gold)] px-8 py-4 text-[12px] uppercase tracking-[0.25em] text-ivory transition hover:bg-[var(--gold)] hover:text-foreground">
              Discover Bridal Edit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute right-8 top-8 hidden text-right text-ivory/70 lg:block">
        <p className="text-[10px] uppercase tracking-[0.4em]">Volume IX</p>
        <p className="font-display text-2xl italic">The Bridal Diaries</p>
      </div>
    </section>
  );
}

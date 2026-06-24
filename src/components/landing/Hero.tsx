import heroFullWidth from "@/assets/hero_full_width.png";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroFullWidth} 
          alt="Elegant Indian bride wearing exquisite gold and diamond bridal jewellery"
          className="h-full w-full object-cover object-right md:object-center"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center text-[var(--ivory)]">
        <p className="animate-[fade-up_0.9s_ease_both] text-[11px] uppercase tracking-[0.45em] text-[var(--gold)]">
          ✦ The Heirloom Edit · 2025
        </p>
        <h1 className="mt-6 font-display text-[48px] leading-[1.02] tracking-tight sm:text-6xl lg:text-[96px] text-white"
            style={{ animation: "fade-up 1s ease 0.1s both", textShadow: "0 4px 24px rgba(0,0,0,0.5)" }}>
          Crafted Elegance
          <br />
          <span className="italic text-[var(--gold-shimmer)]">for every</span> celebration
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-[16px] leading-relaxed text-white/90"
           style={{ animation: "fade-up 1s ease 0.25s both", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>
          A modern Indian jewellery house — heirloom craftsmanship, bridal silhouettes,
          and contemporary diamond stories, made for the women who write their own history.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4" style={{ animation: "fade-up 1s ease 0.4s both" }}>
          <a href="#categories"
             className="group inline-flex items-center gap-3 rounded-full bg-[var(--ivory)] px-8 py-4 text-[12px] uppercase tracking-[0.25em] text-foreground transition hover:bg-[var(--gold)] hover:text-white">
            Shop Collection
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
          </a>
          <a href="#bridal"
             className="inline-flex items-center gap-2 rounded-full border border-white/60 px-8 py-4 text-[12px] uppercase tracking-[0.25em] text-white transition hover:bg-white/10 hover:border-white backdrop-blur-sm">
            Explore Bridal
          </a>
        </div>
      </div>
    </section>
  );
}

import heroBride from "@/assets/hero-bride.jpg";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory pt-28 lg:pt-36">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{ background: "var(--gradient-glow)" }} />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full opacity-50 blur-3xl"
        style={{ background: "var(--gradient-glow)" }} />

      {/* floating particles */}
      {[...Array(8)].map((_, i) => (
        <span key={i}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-[var(--gold)] opacity-60"
          style={{
            top: `${10 + (i * 11) % 80}%`,
            left: `${(i * 13 + 5) % 95}%`,
            animation: `float ${5 + (i % 4)}s ease-in-out ${i * 0.4}s infinite`,
            boxShadow: "0 0 12px var(--gold)",
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-6 pb-20 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:pb-32">
        <div className="lg:col-span-6">
          <p className="animate-[fade-up_0.9s_ease_both] text-[11px] uppercase tracking-[0.45em] text-[var(--gold-deep)]">
            ✦ The Heirloom Edit · 2025
          </p>
          <h1 className="mt-6 font-display text-[44px] leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-[88px]"
              style={{ animation: "fade-up 1s ease 0.1s both" }}>
            Crafted Elegance
            <br />
            <span className="italic text-gold-shimmer">for every</span> celebration
          </h1>
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted-foreground"
             style={{ animation: "fade-up 1s ease 0.25s both" }}>
            A modern Indian jewellery house — heirloom craftsmanship, bridal silhouettes,
            and contemporary diamond stories, made for the women who write their own history.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4" style={{ animation: "fade-up 1s ease 0.4s both" }}>
            <a href="#categories"
               className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-3.5 text-[12px] uppercase tracking-[0.25em] text-ivory transition hover:bg-[var(--maroon)]">
              Shop Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
            </a>
            <a href="#bridal"
               className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-7 py-3.5 text-[12px] uppercase tracking-[0.25em] text-foreground transition hover:bg-[var(--cream)]">
              Explore Bridal
            </a>
          </div>

          <div className="mt-14 grid max-w-md grid-cols-3 gap-6 text-center" style={{ animation: "fade-up 1s ease 0.55s both" }}>
            {[
              ["22K", "Pure Gold"],
              ["BIS", "Hallmarked"],
              ["1000+", "Artisans"],
            ].map(([k, v], i) => (
              <div key={k} className={`${i > 0 ? "border-l border-[var(--gold)]/30" : ""}`}>
                <div className="font-display text-2xl text-foreground">{k}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] max-w-[560px] overflow-hidden rounded-[2px]"
               style={{ boxShadow: "var(--shadow-luxury)", animation: "fade-in 1.4s ease both" }}>
            <img src={heroBride} alt="Indian bride wearing exquisite gold and diamond bridal jewellery"
                 width={1024} height={1280} className="absolute inset-0 h-full w-full object-cover" />
            {/* gold edge */}
            <div className="pointer-events-none absolute inset-3 border border-[var(--gold)]/40" />
          </div>

          {/* floating editorial card */}
          <div className="absolute -left-4 bottom-8 hidden w-[220px] rounded-[2px] bg-ivory/95 p-5 backdrop-blur md:block"
               style={{ boxShadow: "var(--shadow-soft)", animation: "fade-up 1s ease 0.7s both" }}>
            <p className="font-display text-sm italic text-[var(--gold-deep)]">— featured</p>
            <p className="mt-2 font-display text-lg leading-tight text-foreground">Maharani Polki Necklace</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">From ₹ 4,85,000</p>
          </div>

          <div className="absolute -right-2 top-8 hidden rotate-90 text-[10px] uppercase tracking-[0.4em] text-muted-foreground md:block">
            Editorial · Spring · MMXXV
          </div>
        </div>
      </div>

      <div className="hairline mx-auto max-w-[1200px]" />
    </section>
  );
}

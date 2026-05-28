import { Play } from "lucide-react";
import story from "@/assets/brand-story.jpg";

export function BrandStory() {
  return (
    <section className="relative overflow-hidden bg-foreground px-6 py-24 text-ivory lg:px-12 lg:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-40"
           style={{ background: "radial-gradient(60% 50% at 30% 50%, oklch(0.65 0.14 70 / 0.5), transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--gold)]">✦ The Atelier</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl lg:text-[56px]">
            One hundred hands.
            <br />
            <em className="italic text-gold-shimmer">One singular piece.</em>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/75">
            From the goldsmiths of Jaipur to our diamond ateliers in Surat, every Aurelia
            piece is shaped by generations of craft — and by the women who will wear them next.
          </p>
          <div className="mt-9 flex items-center gap-5">
            <button className="group grid h-16 w-16 place-items-center rounded-full border border-[var(--gold)] bg-[var(--gold)]/10 text-ivory transition hover:bg-[var(--gold)] hover:text-foreground">
              <Play className="h-5 w-5 translate-x-0.5" strokeWidth={1.5} fill="currentColor" />
            </button>
            <div>
              <p className="font-display text-lg italic">Watch our story</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">2 min · Behind the craft</p>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2px]"
               style={{ boxShadow: "var(--shadow-luxury)" }}>
            <img src={story} alt="Master jeweller crafting a gold pendant" loading="lazy" width={1600} height={1000}
                 className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="pointer-events-none absolute inset-3 border border-[var(--gold)]/40" />
          </div>
        </div>
      </div>
    </section>
  );
}

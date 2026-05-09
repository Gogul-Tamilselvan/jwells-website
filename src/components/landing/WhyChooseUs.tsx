import { ShieldCheck, Repeat, BadgeCheck, Truck, Lock, Sparkles } from "lucide-react";

const features = [
  { icon: BadgeCheck, t: "Certified Jewellery", d: "Every piece is certified by IGI / SGL." },
  { icon: Repeat, t: "Lifetime Exchange", d: "100% value, lifetime exchange on gold." },
  { icon: ShieldCheck, t: "BIS Hallmarked Gold", d: "Purity you can trust, always." },
  { icon: Truck, t: "Complimentary Shipping", d: "Insured, white-glove delivery worldwide." },
  { icon: Lock, t: "Secure Payments", d: "256-bit encrypted, EMI options available." },
  { icon: Sparkles, t: "Bespoke Design", d: "Custom heirlooms by our master artisans." },
];

export function WhyChooseUs() {
  return (
    <section className="bg-cream px-6 py-24 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-center text-[11px] uppercase tracking-[0.4em] text-[var(--gold-deep)]">✦ The Aurelia Promise</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-3xl leading-tight sm:text-4xl">
          A house built on <em className="italic text-gold-shimmer">trust</em>, craftsmanship, and care.
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, t, d }) => (
            <div key={t} className="group bg-ivory p-8 transition hover:bg-cream lg:p-10">
              <Icon className="h-7 w-7 text-[var(--gold-deep)] transition group-hover:scale-110" strokeWidth={1.2} />
              <h3 className="mt-5 font-display text-xl text-foreground">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Instagram, Facebook, Youtube, MapPin } from "lucide-react";

const cols = [
  { t: "Collections", l: ["Bridal", "Necklaces", "Earrings", "Rings", "Diamond", "Temple"] },
  { t: "Customer Care", l: ["Contact Us", "Book an Appointment", "Care Guide", "Size Guide", "Track Order"] },
  { t: "Policies", l: ["Shipping", "Exchange & Returns", "Lifetime Buyback", "Privacy", "Terms"] },
];

export function Footer() {
  return (
    <footer className="bg-cream px-6 pb-10 pt-20 lg:px-12 lg:pt-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 border-b border-border pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-3xl tracking-[0.35em] text-foreground">AURELIA</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A modern Indian luxury jewellery house. Heirloom craftsmanship,
              bridal couture, and quiet diamonds — made in India, made for the world.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="social"
                   className="grid h-10 w-10 place-items-center rounded-full border border-border text-charcoal hover:border-[var(--gold)] hover:text-[var(--gold-deep)]">
                  <Icon className="h-4 w-4" strokeWidth={1.4} />
                </a>
              ))}
            </div>
            <div className="mt-7 flex items-start gap-3 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 text-[var(--gold-deep)]" strokeWidth={1.4} />
              <div>
                Flagship · Mumbai · Delhi · Bengaluru<br />
                Salons in Chennai, Hyderabad, Jaipur
              </div>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.t} className="lg:col-span-2">
              <p className="text-[11px] uppercase tracking-[0.3em] text-foreground">{c.t}</p>
              <ul className="mt-5 space-y-3">
                {c.l.map((x) => (
                  <li key={x}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground">{x}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.3em] text-foreground">Visit Us</p>
            <p className="mt-5 text-sm text-muted-foreground">
              Mon–Sun · 11am–8pm<br />
              By appointment for bridal salons.
            </p>
            <a href="#" className="mt-4 inline-block text-sm text-[var(--gold-deep)] underline-offset-4 hover:underline">
              Find a store →
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Aurelia Fine Jewellery. All rights reserved.</p>
          <p className="tracking-[0.2em]">CRAFTED IN INDIA · WORN WORLDWIDE</p>
        </div>
      </div>
    </footer>
  );
}

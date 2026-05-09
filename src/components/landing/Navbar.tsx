import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Bridal", "Necklaces", "Earrings", "Rings", "Diamond", "Collections"];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ivory/85 backdrop-blur-md shadow-[0_1px_0_0_var(--color-border)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">
        <nav className="hidden flex-1 items-center gap-8 lg:flex">
          {links.slice(0, 3).map((l) => (
            <a key={l} href="#" className="group relative text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80 hover:text-foreground">
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a href="/" className="flex flex-1 items-center justify-center lg:flex-none">
          <span className="font-display text-2xl tracking-[0.35em] text-foreground lg:text-3xl">
            AUR<span className="text-gold-shimmer">E</span>LIA
          </span>
        </a>

        <div className="flex flex-1 items-center justify-end gap-5">
          <nav className="hidden items-center gap-8 lg:flex">
            {links.slice(3).map((l) => (
              <a key={l} href="#" className="group relative text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/80 hover:text-foreground">
                {l}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <div className="ml-2 flex items-center gap-3 text-charcoal/80">
            <button aria-label="Search" className="hover:text-foreground"><Search className="h-[18px] w-[18px]" strokeWidth={1.4} /></button>
            <button aria-label="Wishlist" className="hover:text-foreground"><Heart className="h-[18px] w-[18px]" strokeWidth={1.4} /></button>
            <button aria-label="Bag" className="relative hover:text-foreground">
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
              <span className="absolute -right-1.5 -top-1 grid h-4 w-4 place-items-center rounded-full bg-[var(--maroon)] text-[9px] font-medium text-ivory">2</span>
            </button>
            <button aria-label="Menu" className="lg:hidden" onClick={() => setOpen((v) => !v)}>
              {open ? <X className="h-5 w-5" strokeWidth={1.4} /> : <Menu className="h-5 w-5" strokeWidth={1.4} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-ivory/95 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <a key={l} href="#" className="py-2 text-sm uppercase tracking-[0.2em] text-charcoal/80">{l}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

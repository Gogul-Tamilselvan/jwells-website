import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

// Maps nav label → category tab value used in ProductsByCategory
const NAV_LINKS: { label: string; category: string }[] = [
  { label: "Bridal",      category: "Bridal" },
  { label: "Necklaces",   category: "Necklaces" },
  { label: "Earrings",    category: "Earrings" },
  { label: "Rings",       category: "Rings" },
  { label: "Diamond",     category: "Diamond" },
  { label: "Collections", category: "All" },
];

function scrollToCategory(category: string) {
  // Dispatch a custom event that ProductsByCategory listens to
  window.dispatchEvent(new CustomEvent("select-category", { detail: category }));
  // Scroll to the products section
  const el = document.getElementById("products");
  if (el) {
    const offset = 80; // navbar height
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const left = NAV_LINKS.slice(0, 3);
  const right = NAV_LINKS.slice(3);

  const linkClass = `group relative text-[11px] font-medium uppercase tracking-[0.2em] cursor-pointer transition-colors ${
    scrolled ? "text-charcoal/80 hover:text-foreground" : "text-white/90 hover:text-white"
  }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/85 backdrop-blur-md shadow-[0_1px_0_0_var(--color-border)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">
        {/* Left nav */}
        <nav className="hidden flex-1 items-center gap-8 lg:flex">
          {left.map(({ label, category }) => (
            <button
              key={label}
              onClick={() => scrollToCategory(category)}
              className={linkClass}
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Logo */}
        <a href="/" className="flex flex-1 items-center justify-center lg:flex-none">
          <span className={`font-display text-2xl tracking-[0.35em] lg:text-3xl transition-colors ${scrolled ? 'text-foreground' : 'text-white'}`}>
            AUR<span className="text-gold-shimmer">E</span>LIA
          </span>
        </a>

        {/* Right nav */}
        <div className="flex flex-1 items-center justify-end gap-5">
          <nav className="hidden items-center gap-8 lg:flex">
            {right.map(({ label, category }) => (
              <button
                key={label}
                onClick={() => scrollToCategory(category)}
                className={linkClass}
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full" />
              </button>
            ))}
          </nav>
          <div className={`ml-2 flex items-center gap-3 transition-colors ${scrolled ? 'text-charcoal/80' : 'text-white'}`}>
            <button
              aria-label="Menu"
              className="lg:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.4} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.4} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-ivory/95 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map(({ label, category }) => (
              <button
                key={label}
                onClick={() => {
                  scrollToCategory(category);
                  setOpen(false);
                }}
                className="py-2 text-left text-sm uppercase tracking-[0.2em] text-charcoal/80 hover:text-foreground"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

import { Home, Grid3x3, Phone } from "lucide-react";

export function MobileBottomNav() {
  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  const items = [
    { Icon: Home, label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { Icon: Grid3x3, label: "Collections", action: () => scrollTo("products") },
    { Icon: Phone, label: "Contact", action: () => scrollTo("contact") },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-ivory/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-3">
        {items.map(({ Icon, label, action }) => (
          <button
            key={label}
            onClick={action}
            className="flex flex-col items-center gap-1 py-3 text-charcoal/80 hover:text-[var(--gold-deep)]"
          >
            <Icon className="h-5 w-5" strokeWidth={1.4} />
            <span className="text-[10px] uppercase tracking-[0.2em]">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

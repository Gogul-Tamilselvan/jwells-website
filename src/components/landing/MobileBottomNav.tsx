import { Home, Grid3x3, Heart, ShoppingBag } from "lucide-react";

export function MobileBottomNav() {
  const items = [
    { Icon: Home, label: "Home" },
    { Icon: Grid3x3, label: "Shop" },
    { Icon: Heart, label: "Saved" },
    { Icon: ShoppingBag, label: "Bag" },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-ivory/95 backdrop-blur-md lg:hidden"
         style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="grid grid-cols-4">
        {items.map(({ Icon, label }) => (
          <button key={label} className="flex flex-col items-center gap-1 py-3 text-charcoal/80 hover:text-[var(--gold-deep)]">
            <Icon className="h-5 w-5" strokeWidth={1.4} />
            <span className="text-[10px] uppercase tracking-[0.2em]">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

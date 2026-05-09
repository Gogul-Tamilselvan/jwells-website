import { Heart, Eye } from "lucide-react";

type Product = {
  name: string;
  price: string;
  img: string;
  tag?: string;
};

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-cream">
        <img src={p.img} alt={p.name} loading="lazy" width={800} height={1000}
             className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-105" />
        {p.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-foreground backdrop-blur">
            {p.tag}
          </span>
        )}
        <button aria-label="Wishlist"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-charcoal backdrop-blur transition hover:bg-ivory hover:text-[var(--maroon)]">
          <Heart className="h-4 w-4" strokeWidth={1.4} />
        </button>

        <div className="absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="flex gap-2">
            <button className="flex-1 rounded-full bg-foreground py-3 text-[10px] uppercase tracking-[0.25em] text-ivory hover:bg-[var(--maroon)]">
              Add to Bag
            </button>
            <button aria-label="Quick view" className="grid h-11 w-11 place-items-center rounded-full bg-ivory text-foreground hover:bg-[var(--cream)]">
              <Eye className="h-4 w-4" strokeWidth={1.4} />
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-2 border border-[var(--gold)]/0 transition-all duration-500 group-hover:border-[var(--gold)]/50" />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg leading-tight text-foreground">{p.name}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">22K Gold · Hallmarked</p>
        </div>
        <p className="whitespace-nowrap text-sm tracking-wide text-foreground">{p.price}</p>
      </div>
    </article>
  );
}

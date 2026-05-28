import { Eye } from "lucide-react";
import type { PreviewPayload } from "./ImagePreviewModal";

type Product = {
  name: string;
  price: string;
  img: string;
  tag?: string;
};

function openPreview(p: Product) {
  const payload: PreviewPayload = { img: p.img, name: p.name, price: p.price };
  window.dispatchEvent(new CustomEvent("open-preview", { detail: payload }));
}

function openEnquiry(p: Product) {
  window.dispatchEvent(new CustomEvent("open-enquiry", { detail: p.name }));
  const el = document.getElementById("contact");
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-cream pb-14 lg:pb-0">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          width={800}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-105"
        />
        {p.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-foreground backdrop-blur">
            {p.tag}
          </span>
        )}

        {/* Eye button — always visible on mobile, hover on desktop */}
        <button
          aria-label="Preview image"
          onClick={() => openPreview(p)}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-foreground backdrop-blur transition-all duration-300 hover:bg-ivory hover:text-[var(--gold-deep)] lg:translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Eye className="h-4 w-4" strokeWidth={1.4} />
        </button>

        {/* Enquire button — always visible on mobile, slides up on desktop */}
        <div className="absolute inset-x-4 bottom-4 transition-all duration-500 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button
            onClick={() => openEnquiry(p)}
            className="w-full rounded-full bg-foreground py-3 text-[10px] uppercase tracking-[0.25em] text-ivory transition hover:bg-[var(--maroon)]"
          >
            Enquire Now
          </button>
        </div>

        <div className="pointer-events-none absolute inset-2 border border-[var(--gold)]/0 transition-all duration-500 group-hover:border-[var(--gold)]/50" />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-tight text-foreground">{p.name}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            22K Gold · Hallmarked
          </p>
        </div>
        <p className="shrink-0 whitespace-nowrap text-sm tracking-wide text-foreground">{p.price}</p>
      </div>
    </article>
  );
}

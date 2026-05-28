import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type PreviewPayload = {
  img: string;
  name: string;
  price: string;
  allImgs?: string[];
  currentIndex?: number;
};

export function ImagePreviewModal() {
  const [data, setData] = useState<PreviewPayload | null>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const open = (e: Event) => {
      const payload = (e as CustomEvent<PreviewPayload>).detail;
      setData(payload);
      setIdx(payload.currentIndex ?? 0);
      document.body.style.overflow = "hidden";
    };
    window.addEventListener("open-preview", open);
    return () => window.removeEventListener("open-preview", open);
  }, []);

  const close = () => {
    setData(null);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!data) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [data, idx]);

  if (!data) return null;

  const imgs = data.allImgs ?? [data.img];
  const current = imgs[idx] ?? data.img;

  function prev() { setIdx((i) => (i - 1 + imgs.length) % imgs.length); }
  function next() { setIdx((i) => (i + 1) % imgs.length); }

  function enquire() {
    close();
    window.dispatchEvent(new CustomEvent("open-enquiry", { detail: data!.name }));
    const el = document.getElementById("contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/80 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="relative mx-4 flex w-full max-w-4xl flex-col overflow-hidden rounded-[2px] bg-ivory shadow-2xl lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-foreground backdrop-blur hover:bg-ivory"
        >
          <X className="h-4 w-4" strokeWidth={1.4} />
        </button>

        {/* Image */}
        <div className="relative aspect-[4/5] w-full bg-cream lg:w-[55%]">
          <img
            src={current}
            alt={data.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {imgs.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Previous"
                className="absolute left-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-ivory/80 text-foreground backdrop-blur hover:bg-ivory"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="absolute right-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-ivory/80 text-foreground backdrop-blur hover:bg-ivory"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
              </button>
              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                {imgs.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === idx ? "w-5 bg-[var(--gold)]" : "w-1.5 bg-ivory/60"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col justify-between p-8 lg:p-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">22K Gold · Hallmarked</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-foreground">{data.name}</h2>
            <p className="mt-3 font-display text-2xl text-[var(--gold-deep)]">{data.price}</p>
            <div className="mt-6 h-px w-12 bg-[var(--gold)]" />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Each piece is handcrafted by master artisans using ethically sourced gold and
              certified stones. Available for customisation — speak to our atelier team.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={enquire}
              className="w-full rounded-full bg-foreground py-4 text-[11px] uppercase tracking-[0.3em] text-ivory transition hover:bg-[var(--maroon)]"
            >
              Enquire About This Piece
            </button>
            <button
              onClick={close}
              className="w-full rounded-full border border-border py-4 text-[11px] uppercase tracking-[0.3em] text-foreground transition hover:border-[var(--gold)]"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

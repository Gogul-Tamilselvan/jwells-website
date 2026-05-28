import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export function Contact() {
  const [product, setProduct] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  // Pre-fill product name when triggered from a product card
  useEffect(() => {
    const handler = (e: Event) => {
      const productName = (e as CustomEvent<string>).detail;
      setProduct(productName);
      setDone(false);
    };
    window.addEventListener("open-enquiry", handler);
    return () => window.removeEventListener("open-enquiry", handler);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDone(true);
    setName("");
    setPhone("");
    setMessage("");
    setProduct("");
  }

  const inputClass =
    "w-full rounded-[2px] border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[var(--gold)] transition";

  return (
    <section id="contact" className="bg-cream px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">

          {/* Left — info */}
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--gold-deep)]">✦ Get in Touch</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl">
              Let's find your
              <br />
              <em className="italic text-gold-shimmer">perfect piece</em>.
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Whether it's a bridal set, a custom commission, or a question about a piece —
              our atelier team is here to help.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--gold)]/40 text-[var(--gold-deep)]">
                  <Phone className="h-4 w-4" strokeWidth={1.4} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Call Us</p>
                  <p className="mt-1 text-sm text-foreground">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--gold)]/40 text-[var(--gold-deep)]">
                  <Mail className="h-4 w-4" strokeWidth={1.4} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Email</p>
                  <p className="mt-1 text-sm text-foreground">hello@aurelia.in</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--gold)]/40 text-[var(--gold-deep)]">
                  <MapPin className="h-4 w-4" strokeWidth={1.4} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Salons</p>
                  <p className="mt-1 text-sm text-foreground">Mumbai · Delhi · Bengaluru</p>
                  <p className="text-sm text-muted-foreground">Chennai · Hyderabad · Jaipur</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2px] bg-ivory p-8 lg:p-10" style={{ boxShadow: "var(--shadow-soft)" }}>
              {done ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="font-display text-5xl text-[var(--gold)]">✦</div>
                  <h3 className="mt-5 font-display text-2xl text-foreground">Thank you</h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Our atelier team will reach out within 24 hours.
                  </p>
                  <button
                    onClick={() => setDone(false)}
                    className="mt-8 rounded-full border border-border px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-foreground hover:border-[var(--gold)]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ananya Mehta"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      Piece of Interest
                    </label>
                    <input
                      type="text"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      placeholder="e.g. Maharani Polki Necklace"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the occasion, customisation needs, or any questions…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-full bg-foreground py-4 text-[11px] uppercase tracking-[0.3em] text-ivory transition hover:bg-[var(--maroon)]"
                  >
                    Send Enquiry
                    <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-24 lg:px-12 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[680px] -translate-x-1/2 -translate-y-1/2 opacity-70 blur-3xl"
           style={{ background: "var(--gradient-glow)" }} />
      <div className="relative mx-auto max-w-2xl text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--gold-deep)]">✦ The Aurelia Letter</p>
        <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl lg:text-[56px]">
          Be the first to discover
          <br />
          <em className="italic text-gold-shimmer">new collections</em>.
        </h2>
        <p className="mt-5 text-[15px] text-muted-foreground">
          Private previews, atelier stories, and quiet invitations to our bridal salons.
        </p>
        <form
          onSubmit={(e) => { e.preventDefault(); if (email) { setDone(true); setEmail(""); } }}
          className="mx-auto mt-10 flex max-w-lg overflow-hidden rounded-full border border-border bg-ivory pl-2 pr-2 py-2"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <input
            type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
          <button type="submit"
                  className="rounded-full bg-foreground px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-ivory transition hover:bg-[var(--maroon)]">
            Subscribe
          </button>
        </form>
        {done && <p className="mt-4 text-sm italic text-[var(--gold-deep)]">Welcome to the Aurelia letter.</p>}
      </div>
    </section>
  );
}

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "center" }: Props) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--gold-deep)]">✦ {eyebrow}</p>
      )}
      <h2 className="mt-4 font-display text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-[56px]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      )}
      <div className={`mt-8 h-px w-16 bg-[var(--gold)] ${align === "center" ? "mx-auto" : ""}`} />
    </div>
  );
}

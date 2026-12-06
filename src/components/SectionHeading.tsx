export default function SectionHeading({ eyebrow, title, intro, align = "center" }: { eyebrow?: string; title: string; intro?: string; align?: "center" | "left" }) {
  const center = align === "center";
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent ${center ? "ornament" : ""}`}>{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-ink/65 sm:text-lg">{intro}</p>}
    </div>
  );
}

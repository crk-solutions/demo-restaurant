import Image from "next/image";
import { site } from "@/lib/site";

export default function About() {
  const { about } = site;
  return (
    <section id="about" className="ember-glow border-y border-white/5 bg-surface px-5 py-24 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50">
            <Image src={about.image} alt={`The grill at ${site.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-2 rounded-2xl border border-accent/30 bg-bg/90 px-6 py-4 backdrop-blur sm:-right-6">
            <p className="font-display text-3xl font-semibold text-accent">100%</p>
            <p className="text-xs uppercase tracking-widest text-ink/60">Charcoal grilled</p>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">Our story</p>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">{about.heading}</h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="mt-5 text-lg leading-relaxed text-ink/70">
              {p}
            </p>
          ))}
          {about.highlights.length > 0 && (
            <ul className="mt-8 grid gap-3 text-sm font-medium sm:grid-cols-2">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/20 text-xs text-accent">✓</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

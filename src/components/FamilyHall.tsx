import Image from "next/image";
import { site, whatsappLink } from "@/lib/site";

export default function FamilyHall() {
  const hall = site.familyHall;
  if (!hall) return null;
  return (
    <section id="family-hall" className="relative overflow-hidden px-5 py-24 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="md:order-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50">
            <Image src={hall.image} alt={`Family hall at ${site.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/25 to-transparent mix-blend-multiply" />
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">Family hall</p>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">{hall.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">{hall.intro}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {hall.features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-surface p-5">
                <dt className="font-display text-xl font-semibold text-accent">{f.title}</dt>
                <dd className="mt-1 text-sm text-ink/60">{f.text}</dd>
              </div>
            ))}
          </dl>
          <a
            href={whatsappLink(hall.ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full border border-accent/60 px-7 py-3.5 font-semibold text-accent transition hover:bg-accent hover:text-black"
          >
            {hall.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

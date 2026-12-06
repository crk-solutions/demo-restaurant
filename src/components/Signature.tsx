import Image from "next/image";
import { formatPKR, site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Signature() {
  const sig = site.signature;
  if (!sig) return null;
  return (
    <section className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Signature dishes" title={sig.heading} intro={sig.intro} />
        <div className="grid gap-6 md:grid-cols-3">
          {sig.dishes.map((d) => (
            <article key={d.name} className="group overflow-hidden rounded-3xl border border-white/10 bg-surface">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={d.image} alt={d.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-sm font-semibold text-accent backdrop-blur">
                  {formatPKR(d.price)}
                </span>
              </div>
              <div className="p-6 pt-2">
                <h3 className="font-display text-2xl font-semibold">{d.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{d.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { labels, site, whatsappLink } from "@/lib/site";

export default function Hero() {
  const { hero } = site;
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden text-white md:items-center">
      <Image src={hero.image} alt={`${site.name} in ${site.locality}`} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-black/60 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-32 sm:px-6 md:pb-10">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-black/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-accent backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
          {hero.kicker ?? site.locality}
        </p>
        <h1 className="max-w-3xl font-display text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl md:text-7xl">
          {hero.heading}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{hero.subheading}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {site.sections.menu && (
            <a
              href="#menu"
              className="rounded-full bg-primary px-8 py-4 text-center font-semibold text-primary-text shadow-[0_10px_40px_-10px] shadow-primary transition hover:brightness-110"
            >
              {hero.primaryButton || labels.menuCta}
            </a>
          )}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/40 bg-white/5 px-8 py-4 text-center font-semibold backdrop-blur transition hover:border-white hover:bg-white hover:text-black"
          >
            {hero.secondaryButton || labels.order}
          </a>
        </div>

        {hero.stats && hero.stats.length > 0 && (
          <dl className="mt-12 mr-14 grid max-w-2xl grid-cols-3 sm:mr-0 divide-x divide-white/15 border-t border-white/15 pt-6">
            {hero.stats.map((s) => (
              <div key={s.label} className="px-2.5 first:pl-0 sm:px-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block whitespace-nowrap font-display text-lg font-semibold text-accent sm:text-2xl">{s.value}</span>
                  <span className="mt-1 block text-[10px] uppercase tracking-wider text-white/60 sm:text-sm sm:normal-case sm:tracking-normal">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

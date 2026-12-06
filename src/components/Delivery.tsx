import { labels, phoneLink, site, whatsappLink } from "@/lib/site";

export default function Delivery() {
  const d = site.delivery;
  if (!d) return null;
  return (
    <section id="delivery" className="px-5 pb-24 sm:px-6">
      <div className="ember-glow relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-primary/25 bg-surface p-6 sm:p-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">Home delivery</p>
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">{d.heading}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">{d.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-7 py-3.5 text-center font-semibold text-primary-text transition hover:brightness-110">
                {labels.order}
              </a>
              <a href={phoneLink()} className="rounded-full border border-white/25 px-7 py-3.5 text-center font-semibold transition hover:border-white">
                Call {site.contact.phone}
              </a>
            </div>
          </div>
          <div>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {d.details.map((x) => (
                <div key={x.label} className="bg-bg/80 p-5">
                  <dt className="text-xs uppercase tracking-widest text-ink/50">{x.label}</dt>
                  <dd className="mt-1.5 font-semibold">{x.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-ink/50">We deliver to</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {d.areas.map((a) => (
                <li key={a} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-ink/80">
                  {a}
                </li>
              ))}
            </ul>
            {d.note && <p className="mt-5 text-sm text-ink/50">{d.note}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

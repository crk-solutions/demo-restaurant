import { phoneLink, site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

/** Opening hours + address + Google Map embed (no API key needed). */
export default function Hours() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapQuery)}&z=15&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.contact.mapQuery)}`;

  return (
    <section id="visit" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Visit us" title="Opening hours & location" />
        <div className="grid gap-6 md:grid-cols-5">
          <div className="rounded-[2rem] border border-white/10 bg-surface p-6 sm:p-9 md:col-span-2">
            <h3 className="font-display text-2xl font-semibold text-accent">Opening hours</h3>
            <dl className="mt-4 divide-y divide-white/10 text-sm">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4 py-3">
                  <dt className="font-medium">{h.day}</dt>
                  <dd className={`text-right ${h.hours.toLowerCase() === "closed" ? "text-red-400" : "text-ink/65"}`}>{h.hours}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 font-display text-2xl font-semibold text-accent">Address</h3>
            <p className="mt-2 text-ink/75">{site.contact.address}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={directions} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-text hover:brightness-110">
                Get directions
              </a>
              <a href={phoneLink()} className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold hover:border-white">
                Call {site.contact.phone}
              </a>
            </div>
          </div>
          <div className="min-h-96 overflow-hidden rounded-[2rem] border border-white/10 md:col-span-3">
            <iframe
              title={`Map of ${site.contact.mapQuery}`}
              src={mapSrc}
              className="h-full min-h-96 w-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.6)_brightness(0.95)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

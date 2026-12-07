import { navLinks, phoneLink, site } from "@/lib/site";

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  googleReviews: "Google",
};

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => !!url);
  return (
    <footer className="border-t border-white/10 bg-black/40 px-5 pb-28 pt-16 text-ink/65 sm:px-6 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-ink">{site.name}</p>
          <p className="mt-2 text-sm">{site.tagline}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3 text-sm">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-3.5 py-1.5 transition hover:border-accent hover:text-accent">
                    {socialLabels[key] ?? key}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-ink">Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {navLinks().map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="text-sm not-italic">
          <p className="font-semibold text-ink">Find us</p>
          <p className="mt-3">{site.contact.address}</p>
          <p className="mt-2">
            <a href={phoneLink()} className="hover:text-accent">
              {site.contact.phone}
            </a>
          </p>
          {site.contact.email && (
            <p className="mt-2">
              <a href={`mailto:${site.contact.email}`} className="hover:text-accent">
                {site.contact.email}
              </a>
            </p>
          )}
        </address>
      </div>
      {site.demoNotice && (
        <p className="mx-auto mt-10 max-w-6xl rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-xs text-accent">{site.demoNotice}</p>
      )}
      <div className="mx-auto mt-6 flex max-w-6xl flex-col gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        {site.credit && (
          <p>
            <a href="https://wa.me/923392766707" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
              Website by CRK Solutions — 0339 2766707
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}

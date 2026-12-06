import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-accent" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill={i < rating ? "currentColor" : "none"} stroke="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="ember-glow border-y border-white/5 bg-surface px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Reviews" title="What our guests say" />
        {site.reviewsNote && (
          <p className="mx-auto -mt-6 mb-10 w-fit rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-center text-xs font-semibold text-accent">
            {site.reviewsNote}
          </p>
        )}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {site.reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl border border-white/10 bg-bg/70 p-7">
              <div className="flex items-center justify-between">
                <Stars rating={r.rating} />
                <span className="font-display text-5xl leading-none text-primary/40" aria-hidden>
                  &ldquo;
                </span>
              </div>
              <blockquote className="mt-3 flex-1 leading-relaxed text-ink/80">{r.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5 text-sm">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/20 font-semibold text-accent" aria-hidden>
                  {r.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{r.name}</span>
                  {r.source && <span className="text-xs text-ink/50">{r.source}</span>}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        {site.social.googleReviews && (
          <p className="mt-8 text-center">
            <a href={site.social.googleReviews} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline-offset-4 hover:underline">
              Read more reviews on Google →
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { formatPKR, labels, site, whatsappLink } from "@/lib/site";
import SectionHeading from "./SectionHeading";

/** Menu for restaurants/cafés, Services for salons. Categories become tabs. */
export default function Menu() {
  const { menu } = site;
  const [active, setActive] = useState(0);
  const category = menu.categories[active];

  return (
    <section id="menu" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={labels.menu} title={menu.heading} intro={menu.intro} />

        <div
          role="tablist"
          aria-label={`${labels.menu} categories`}
          className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {menu.categories.map((c, i) => (
            <button
              key={c.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                i === active
                  ? "border-primary bg-primary text-primary-text shadow-lg shadow-primary/30"
                  : "border-white/15 text-ink/75 hover:border-accent/60 hover:text-ink"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-surface p-5 sm:p-10">
          <h3 className="mb-4 font-display text-2xl font-semibold text-accent sm:text-3xl">{category.name}</h3>
          <ul role="tabpanel" className="grid gap-x-12 md:grid-cols-2">
            {category.items.map((item) => (
              <li key={item.name} className="border-b border-white/10 py-5">
                <div className="flex items-baseline gap-3">
                  <h4 className="text-base font-semibold sm:text-lg">{item.name}</h4>
                  <span className="mb-1 flex-1 border-b border-dotted border-white/20" aria-hidden />
                  {!item.variants && (
                    <span className="whitespace-nowrap font-semibold text-accent">
                      {formatPKR(item.price)}
                      {item.priceNote && <span className="ml-1 text-xs font-normal text-ink/50">{item.priceNote}</span>}
                    </span>
                  )}
                </div>
                {item.variants && (
                  <p className="mt-1 flex flex-wrap gap-x-4 text-sm font-semibold text-accent">
                    {item.variants.map((v) => (
                      <span key={v.label}>
                        <span className="mr-1 font-normal text-ink/50">{v.label}</span>
                        {formatPKR(v.price)}
                      </span>
                    ))}
                  </p>
                )}
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  {item.description && <p className="text-sm text-ink/55">{item.description}</p>}
                  {item.tag && (
                    <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      {item.tag}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          {menu.footnote && <p className="text-sm text-ink/55">{menu.footnote}</p>}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-text transition hover:brightness-110">
            {labels.order}
          </a>
        </div>
      </div>
    </section>
  );
}

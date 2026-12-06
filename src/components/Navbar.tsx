"use client";

import { useEffect, useState } from "react";
import { labels, navLinks, site, whatsappLink } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = navLinks();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "border-b border-white/10 bg-bg/85 text-ink backdrop-blur-md" : "bg-transparent text-white"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-base text-primary-text" aria-hidden>
            {site.name.charAt(0)}
          </span>
          {site.name}
        </a>

        <ul className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="opacity-90 transition hover:opacity-100 hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-5 py-2.5 text-primary-text transition hover:brightness-110"
            >
              {labels.order}
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <ul className="border-t border-white/10 bg-bg px-5 pb-5 lg:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-primary py-3 text-center font-semibold text-primary-text">
              {labels.order}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}

"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions";
import { labels, site, whatsappLink } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const initial: ContactState = { status: "idle", message: "" };

const inputClass =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const err = state.fieldErrors ?? {};

  return (
    <section id="contact" className="ember-glow border-t border-white/5 bg-surface px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Contact"
          title="Bookings, events & bulk orders"
          intro={`Planning a dawat, birthday or office lunch? Send us a message and we'll get back to you quickly, or ${labels.order.toLowerCase()}.`}
        />

        {state.status === "success" ? (
          <div role="status" className="rounded-[2rem] border border-white/10 bg-bg p-8 text-center">
            <p className="font-display text-2xl font-bold">Message sent ✓</p>
            <p className="mt-2 text-ink/70">{state.message}</p>
          </div>
        ) : (
          <form action={action} className="space-y-5 rounded-[2rem] border border-white/10 bg-bg/80 p-6 sm:p-9" noValidate>
            {/* Honeypot field, hidden from people */}
            <div className="hidden" aria-hidden>
              <label>
                Company <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name *
                <input name="name" required autoComplete="name" className={inputClass} aria-invalid={!!err.name} />
                {err.name && <span className="mt-1 block text-xs text-red-400">{err.name}</span>}
              </label>
              <label className="block text-sm font-medium">
                Phone / WhatsApp *
                <input name="phone" type="tel" required autoComplete="tel" placeholder="03xx xxxxxxx" className={inputClass} aria-invalid={!!err.phone} />
                {err.phone && <span className="mt-1 block text-xs text-red-400">{err.phone}</span>}
              </label>
            </div>
            <label className="block text-sm font-medium">
              Email (optional)
              <input name="email" type="email" autoComplete="email" className={inputClass} />
            </label>
            <label className="block text-sm font-medium">
              Message *
              <textarea name="message" required rows={4} className={inputClass} aria-invalid={!!err.message} />
              {err.message && <span className="mt-1 block text-xs text-red-400">{err.message}</span>}
            </label>

            {state.status === "error" && (
              <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {state.message}{" "}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  Open WhatsApp
                </a>
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-text transition hover:brightness-110 disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send message"}
            </button>
            <p className="text-center text-xs text-ink/50">
              Or call us on{" "}
              <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`} className="underline">
                {site.contact.phone}
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

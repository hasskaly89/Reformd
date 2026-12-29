import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { contactFormEnabled } from "@/lib/contact";
import { PHONE, PHONE_HREF, SOCIAL_LINKS, STUDIO_LIST } from "@/lib/constants";
import { withOg } from "@/lib/meta";

export const metadata: Metadata = withOg({
  title: "Contact",
  description:
    "Contact Reformd Pilates: phone, studio emails, addresses in Cecil Hills and Kings Park, class times and the $49 intro offer.",
  alternates: { canonical: "/contact" },
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Come and say hello."
        lede={
          <>
            Call us on{" "}
            <a href={PHONE_HREF} className="tabular text-brown underline underline-offset-4">
              {PHONE}
            </a>
            ,{" "}
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-brown underline underline-offset-4">
              message us on Instagram
            </a>
            , email your studio below, or drop in before or after a class. The team at the desk can help with memberships,
            bookings and the creche.
          </>
        }
      />
      <section className="container-tight section grid gap-10 md:grid-cols-2">
        {STUDIO_LIST.map((s) => (
          <article key={s.slug} className="border-t border-brown/15 pt-6">
            <h2 className="text-3xl">{s.shortName}</h2>
            <address className="mt-3 text-lg not-italic leading-relaxed">
              {s.address}
              <br />
              {s.suburb} {s.state} {s.postcode}
            </address>
            <a
              href={s.mapsEmbed.replace("&output=embed", "")}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex min-h-[44px] items-center text-sm text-brown underline-offset-4 hover:underline"
            >
              Get directions →
            </a>
            <p className="mt-2 text-lg">
              <a href={`mailto:${s.email}`} className="text-brown underline underline-offset-4 [overflow-wrap:anywhere]">
                {s.email}
              </a>
            </p>
            <div className="mt-6">
              <p className="text-sm text-charcoal/75">New here? 4 classes for $49, new clients only.</p>
              <a
                href={s.mindbody.introOfferUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-3"
              >
                Claim $49 at {s.shortName} <span aria-hidden>→</span>
              </a>
            </div>
            <p className="eyebrow mt-8">Class times</p>
            <ul className="mt-3 max-w-sm space-y-1.5 text-sm">
              {s.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-charcoal/70">{h.open}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      {/* Shows once RESEND_API_KEY is set in Vercel (see lib/contact.ts) */}
      {contactFormEnabled() && (
        <section id="message" className="bg-cement-100/50">
          <div className="container-tight section grid gap-8 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow">Message us</p>
              <h2 className="mt-3 text-3xl md:text-4xl">Send us a message.</h2>
              <p className="mt-3 text-charcoal/80">Questions about classes, memberships or the creche. The studio team replies by email.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      )}
    </>
  );
}

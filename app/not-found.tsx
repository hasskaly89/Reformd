import Link from "next/link";

import { STUDIO_LIST } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="bg-gradient-to-b from-cream to-cement-100/60">
      <div className="container-tight section">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-5 max-w-3xl text-balance text-[2.25rem] sm:text-5xl md:text-6xl">
          This page has moved.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/75">
          Looking for class times or prices? Pick your studio below.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
          {STUDIO_LIST.map((s) => (
            <div key={s.slug} className="border-t border-brown/15 pt-6">
              <h2 className="text-2xl">{s.shortName}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/schedule/${s.slug}`} className="btn btn-sm btn-primary">
                  Class times
                </Link>
                <Link href={`/pricing?studio=${s.slug}`} className="btn btn-sm btn-outline">
                  Pricing
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-charcoal/75">
          Or head back to the{" "}
          <Link href="/" className="text-brown underline underline-offset-4">
            home page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

import { ImageSlot } from "@/components/ui/image-slot";
import { SectionHeading } from "@/components/ui/section-heading";
import { FIRST_VISIT } from "@/lib/constants";

/** Owner-confirmed first-visit facts (9 Nov): 50-minute classes, grip socks required, arrive 10 minutes early, socks and towels sold in studio. */
const STEPS = [
  {
    title: "Start with Balanced",
    body: "Our foundation class. Precision, breath and control, at your pace.",
  },
  {
    title: `Arrive ${FIRST_VISIT.arriveEarlyMinutes} minutes early`,
    body: `Time to check in and get settled before class starts. After your first class, ${FIRST_VISIT.returningArriveMinutes} minutes is plenty.`,
  },
  {
    title: `Classes run ${FIRST_VISIT.classMinutes} minutes`,
    body: "Full-body reformer work from warm-up to final stretch.",
  },
  {
    title: "Grip socks required",
    body: `Forgot yours? ${FIRST_VISIT.forSale} are for sale at the front desk.`,
  },
];

export function FirstVisit() {
  return (
    <section className="border-t border-brown/10 bg-cream">
      <div className="container-tight section">
        <SectionHeading eyebrow="Your first visit" title="First class? Here's what to expect." />
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <ol className="grid gap-x-10 border-t border-brown/15 sm:grid-cols-2 lg:col-span-7">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4 border-b border-brown/15 py-6">
                <span className="font-display text-2xl leading-none text-brown/75 tabular" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg md:text-xl">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-charcoal/75">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ImageSlot
            src="/images/shoot/first-visit-welcome.jpg"
            alt="Two members being welcomed at the Reformd Pilates Cecil Hills front desk"
            className="lg:col-span-5"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}

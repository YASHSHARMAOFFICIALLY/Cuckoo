import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const services = [
  {
    title: "Website or landing page",
    body: "A fast, sharp site that explains what you do and turns visitors into signups.",
    time: ["2–3", "weeks"],
    points: ["Copy structure and design in Figma", "Built in Next.js, tuned for speed"],
    link: { label: "Landing page details", href: "/services/landing-pages" },
  },
  {
    title: "App or MVP build",
    body: "The first real version of your product, scoped tight so you can ship and learn.",
    time: ["3–4", "weeks"],
    points: ["Core flows, auth and payments", "Clean code your next hire can pick up"],
    link: { label: "MVP details", href: "/services/mvp-development" },
  },
  {
    title: "Monthly retainer",
    body: "Ongoing design and development for teams that keep shipping after launch.",
    time: ["24–48", "hours per update"],
    points: ["Flexible scope, month to month", "Pause or stop anytime"],
    link: { label: "How the retainer works", href: "/pricing#retainer" },
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="wrap py-20 sm:py-24">
        <SectionHeading eyebrow="Services" title="Three ways to work together." hl="work together" sub="Pick a one-off build or keep us on for ongoing work." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <Reveal key={s.title} className="h-full">
              <article className="card lift flex h-full flex-col p-7 sm:p-8">
                <p className="flex items-baseline gap-1.5 text-accent">
                  <span className="text-4xl font-bold tracking-[-0.03em] tabular-nums">{s.time[0]}</span>
                  <span className="text-sm font-semibold">{s.time[1]}</span>
                </p>
                <h3 className="mt-4 text-xl font-bold tracking-[-0.015em] text-ink">{s.title}</h3>
                <p className="mt-3 text-muted lg:min-h-[3lh]">{s.body}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-base">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link href={s.link.href} className="inline-flex min-h-10 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-hover">
                    {s.link.label}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-lg text-muted">
          Budgeting first?{" "}
          <Link href="/tools/mvp-cost-calculator" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover">
            Estimate your build
          </Link>{" "}
          with the free calculator.
        </p>
      </div>
    </section>
  );
}

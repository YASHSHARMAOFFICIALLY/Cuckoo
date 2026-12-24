import Link from "next/link";
import PageShell from "@/components/PageShell";
import { Block, Bullets } from "@/components/ui/Block";
import type { FaqItem } from "@/content/faq";
import { pageMetadata } from "@/content/site";

export const metadata = pageMetadata(
  "/pricing",
  "Pricing and how we work | cuckoo",
  "How cuckoo charges: 50% upfront and 50% at launch for landing pages (2–3 weeks) and MVPs (3–4 weeks), or a monthly retainer you can pause anytime.",
);

const offers = [
  {
    name: "Landing page",
    href: "/services/landing-pages",
    timeline: "2–3 weeks",
    payment: "50% upfront, 50% at launch",
  },
  {
    name: "MVP",
    href: "/services/mvp-development",
    timeline: "3–4 weeks",
    payment: "50% upfront, 50% at launch",
  },
  {
    name: "Monthly retainer",
    href: "/services/monthly-retainer",
    timeline: "Updates in 24–48 hours",
    payment: "Billed monthly, pause anytime",
  },
];

const faqs: FaqItem[] = [
  {
    q: "How does payment work?",
    k: "50% upfront to book your slot and 50% at launch.",
    a: " Retainers are billed monthly and you can pause or cancel anytime.",
  },
  {
    q: "How much will my project cost?",
    k: "It depends on scope, so we talk first.",
    a: " You get the price and a firm timeline after a free 15-minute call, before any work starts.",
  },
  {
    q: "How do revisions work?",
    k: "Revisions are unlimited within the agreed scope.",
    a: " If you want to add something new mid-project, we scope it together and tell you upfront what it changes.",
  },
  {
    q: "What if I'm not happy?",
    k: "Tell us early and we fix it.",
    a: " Design is signed off before any code is written. If we still can't get it right, we'll work out a fair refund.",
  },
];

export default function PricingPage() {
  return (
    <PageShell
      crumbs={[{ name: "Pricing", path: "/pricing" }]}
      title="Pricing and how we work"
      answer="cuckoo works three ways: a landing page in 2–3 weeks, an MVP in 3–4 weeks, or a monthly retainer with updates in 24–48 hours that you can pause anytime. Projects are paid 50% upfront and 50% at launch, and the price is agreed after a free 15-minute call, before work starts."
      faqs={faqs}
    >
      <section className="wrap pb-14 sm:pb-16">
        <h2 className="sr-only">Ways to work together</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {offers.map((o) => (
            <article key={o.name} className="card p-7">
              <h3 className="text-xl font-bold text-ink">
                <Link href={o.href} className="underline decoration-line underline-offset-4 hover:decoration-accent">
                  {o.name}
                </Link>
              </h3>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-sm text-muted">Timeline</dt>
                  <dd className="font-semibold text-ink">{o.timeline}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Payment</dt>
                  <dd className="font-semibold text-ink">{o.payment}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Ownership</dt>
                  <dd className="font-semibold text-ink">100% yours</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
      <Block title="How you get a price">
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-ink">
          <li>Book a free 15-minute call and tell us what you&apos;re building.</li>
          <li>We agree what goes in the first version and what waits.</li>
          <li>You get a price and a firm timeline. Nothing starts until you say yes.</li>
        </ol>
      </Block>
      <div id="retainer" className="scroll-mt-24">
        <Block title="Monthly retainer">
          <p>Ongoing design and development for teams that keep shipping after launch.</p>
          <Bullets
            items={["Updates in 24–48 hours", "Flexible scope, month to month", "Pause or stop anytime"]}
          />
        </Block>
      </div>
      <Block title="What's not included">
        <Bullets
          items={[
            "Hosting fees and paid third-party services",
            "Large content migrations",
            "Ongoing marketing",
          ]}
        />
      </Block>
    </PageShell>
  );
}

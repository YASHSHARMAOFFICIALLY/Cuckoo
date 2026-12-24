import Link from "next/link";
import PageShell from "@/components/PageShell";
import { serviceSchema } from "@/components/JsonLd";
import { Block, Bullets, Facts, linkClass } from "@/components/ui/Block";
import { usClientsFaq, type FaqItem } from "@/content/faq";
import { pageMetadata } from "@/content/site";

const path = "/services/mvp-development";
const description =
  "cuckoo builds MVPs for startup founders in 3–4 weeks: one core flow, designed in Figma and built in Next.js with auth and payments. You own the code.";

export const metadata = pageMetadata(path, "MVP Development for Startups in 3–4 Weeks (Next.js) | cuckoo", description);

const faqs: FaqItem[] = [
  {
    q: "How long does an MVP take?",
    k: "Most MVPs take 3–4 weeks.",
    a: " You get a firm timeline after a 15-minute discovery call, before any work starts.",
  },
  {
    q: "How much does an MVP cost?",
    k: "It depends on scope, platforms and deadline.",
    a: " The free MVP cost calculator gives a planning range in under a minute. It is an estimate, not a quote. The price is agreed before work starts.",
  },
  {
    q: "Who owns the code?",
    k: "You do, from the first commit.",
    a: " The code lives in your own GitHub repo, and the design files and hosting accounts are yours too.",
  },
  {
    q: "What if I want to add features mid-project?",
    k: "We scope the change together first.",
    a: " You hear what it does to the timeline before we build it. Revisions within the agreed scope are unlimited.",
  },
  usClientsFaq,
];

export default function MvpDevelopmentPage() {
  return (
    <PageShell
      crumbs={[{ name: "MVP development", path }]}
      title="MVP development for startup founders"
      answer="cuckoo builds MVPs for startup founders in 3–4 weeks. Yash Sharma scopes the first version around one core flow, designs it in Figma, and builds it in Next.js with auth and payments. You pay 50% upfront and 50% at launch, and the code, design files and hosting accounts are yours from day one."
      schema={[serviceSchema("MVP development", path, description)]}
      faqs={faqs}
    >
      <Block title="At a glance">
        <Facts
          rows={[
            ["Timeline", "3–4 weeks for most MVPs, agreed before work starts"],
            ["Payment", "50% upfront to book your slot, 50% at launch"],
            ["Built with", "Next.js"],
            ["Ownership", "Code, design files and accounts are 100% yours"],
            ["Progress", "Preview links every few days"],
          ]}
        />
        <p>
          <Link href="/tools/mvp-cost-calculator" className={linkClass}>
            Estimate your MVP budget
          </Link>
        </p>
      </Block>
      <Block title="What's in version one">
        <Bullets
          items={[
            "The one core journey your first users need",
            "Auth and payments, if the product needs them",
            "Figma designs for every screen, signed off before any code is written",
            "Clean code your next hire can pick up",
            "Launch on your own hosting and domain, with fixes after go-live",
          ]}
        />
      </Block>
      <Block title="What waits for version two">
        <p>
          Anything that doesn&apos;t test the idea. If your list has 30 features, the first job is cutting it to one
          sentence: a user can do the one painful thing more easily than today. The MVP is built around that flow, and
          the rest waits until real users ask for it.
        </p>
      </Block>
      <Block title="How it runs">
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-ink">
          <li>Discovery call: 15 minutes to talk through the idea and check we&apos;re a fit.</li>
          <li>Design: flows and screens in Figma. You review, we refine.</li>
          <li>Build: the approved design becomes code, with preview links every few days.</li>
          <li>Launch: live in your accounts, with your domain connected.</li>
        </ol>
      </Block>
      <Block title="Recent work">
        <p>
          <Link href="/work/elevate-with-ana" className={linkClass}>
            Elevate With Ana
          </Link>{" "}
          is a client membership and course platform with courses, live sessions and a 7-day initiation flow.
        </p>
      </Block>
    </PageShell>
  );
}

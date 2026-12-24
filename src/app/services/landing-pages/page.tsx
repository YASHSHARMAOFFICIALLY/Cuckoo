import Link from "next/link";
import PageShell from "@/components/PageShell";
import { serviceSchema } from "@/components/JsonLd";
import { Block, Bullets, Facts, linkClass } from "@/components/ui/Block";
import { usClientsFaq, type FaqItem } from "@/content/faq";
import { pageMetadata } from "@/content/site";

const path = "/services/landing-pages";
const description =
  "cuckoo designs and builds startup landing pages in Next.js, live in 2–3 weeks on your own hosting and domain. Figma design included, and you own every file.";

export const metadata = pageMetadata(path, "Next.js Landing Pages for Startups in 2–3 Weeks | cuckoo", description);

const faqs: FaqItem[] = [
  {
    q: "How long does a landing page take?",
    k: "Most landing pages take 2–3 weeks.",
    a: " The timeline is agreed after a 15-minute discovery call, before any work starts.",
  },
  {
    q: "Should I just use a template?",
    k: "If you need something online this week, probably yes.",
    a: " A template is cheaper and faster. Hire a studio when the page has to explain something a template wasn't written for, or when you want code your team will keep building on.",
  },
  {
    q: "How do revisions work?",
    k: "Revisions are unlimited within the agreed scope.",
    a: " You sign off the design in Figma before any code is written. Anything new is scoped together first.",
  },
  {
    q: "How does payment work?",
    k: "50% upfront to book your slot and 50% at launch.",
    a: " The calculator on this site gives a planning range before you talk to anyone.",
  },
  usClientsFaq,
];

export default function LandingPagesPage() {
  return (
    <PageShell
      crumbs={[{ name: "Landing pages", path }]}
      title="Next.js landing pages for startups"
      answer="cuckoo designs and builds startup landing pages in Next.js, live in 2–3 weeks. You get the copy structure and design in Figma, a fast Next.js build, and launch on your own hosting and domain. The timeline is agreed before work starts; you pay 50% upfront and 50% at launch, and own every file."
      schema={[serviceSchema("Landing page design and development", path, description)]}
      faqs={faqs}
    >
      <Block title="At a glance">
        <Facts
          rows={[
            ["Timeline", "2–3 weeks for most landing pages"],
            ["Payment", "50% upfront to book your slot, 50% at launch"],
            ["Built with", "Figma, then Next.js"],
            ["Ownership", "Code, design files and accounts are 100% yours"],
            ["Revisions", "Unlimited within the agreed scope"],
          ]}
        />
        <p>
          <Link href="/tools/mvp-cost-calculator" className={linkClass}>
            Estimate your landing page budget
          </Link>
        </p>
      </Block>
      <Block title="What you get">
        <Bullets
          items={[
            "Copy structure: what the page says, and in what order",
            "Figma design, signed off before the build",
            "A Next.js build tuned for speed, on phones as well as desktop",
            "Hosting, domain and analytics set up under your name",
          ]}
        />
      </Block>
      <Block title="Next.js, a site builder or a template?">
        <Facts
          rows={[
            ["Template", "Best when budget is tight and a standard layout already fits your product."],
            ["Framer or Webflow", "Best when a marketer will edit the page often and it stays separate from the app."],
            ["Next.js", "Best when the page will grow into a product, or your team wants the site in its own codebase."],
          ]}
        />
      </Block>
      <Block title="Building the product too?">
        <p>
          See{" "}
          <Link href="/services/mvp-development" className={linkClass}>
            MVP development
          </Link>{" "}
          or browse{" "}
          <Link href="/work" className={linkClass}>
            recent work
          </Link>
          .
        </p>
      </Block>
    </PageShell>
  );
}

import Link from "next/link";
import PageShell from "@/components/PageShell";
import { serviceSchema } from "@/components/JsonLd";
import { Block, Bullets, Facts, linkClass } from "@/components/ui/Block";
import { usClientsFaq, type FaqItem } from "@/content/faq";
import { pageMetadata } from "@/content/site";

const path = "/services/monthly-retainer";
const description =
  "Monthly Next.js design and development for startups that keep shipping after launch. Updates in 24–48 hours, month to month, pause or stop anytime.";

export const metadata = pageMetadata(path, "Monthly Next.js Development Retainer for Startups | cuckoo", description);

const faqs: FaqItem[] = [
  {
    q: "How fast are updates?",
    k: "Updates are delivered in 24–48 hours.",
    a: " Bigger pieces of work are scoped with you first, so you know when to expect them.",
  },
  {
    q: "Can I pause or cancel?",
    k: "Yes, anytime.",
    a: " The retainer is billed monthly and runs month to month.",
  },
  {
    q: "How much does it cost?",
    k: "It depends on how much you want to ship each month.",
    a: " We agree the price on a free 15-minute call, before any work starts.",
  },
  {
    q: "Who owns the work?",
    k: "You do.",
    a: " Code goes into your own GitHub repo and design files stay yours, during the retainer and after it.",
  },
  usClientsFaq,
];

export default function MonthlyRetainerPage() {
  return (
    <PageShell
      crumbs={[{ name: "Monthly retainer", path }]}
      title="Monthly Next.js development for startups"
      answer="cuckoo's monthly retainer is ongoing design and development for startups that keep shipping after launch. Updates are delivered in 24–48 hours, scope is flexible and it runs month to month. You can pause or stop anytime, and the code and design files are yours."
      schema={[serviceSchema("Monthly design and development retainer", path, description)]}
      faqs={faqs}
    >
      <Block title="At a glance">
        <Facts
          rows={[
            ["Updates", "24–48 hours"],
            ["Commitment", "Month to month, pause or stop anytime"],
            ["Payment", "Billed monthly"],
            ["Ownership", "Code and design files are 100% yours"],
          ]}
        />
      </Block>
      <Block title="What it covers">
        <Bullets
          items={[
            "New pages and features",
            "Design changes in Figma, then in code",
            "Fixes and improvements after launch",
            "AI integrations in an existing product",
          ]}
        />
      </Block>
      <Block title="When it fits">
        <p>
          Your product is live, there is a steady list of things to improve, and it isn&apos;t time to hire yet. If you
          still need a first version, start with{" "}
          <Link href="/services/mvp-development" className={linkClass}>
            MVP development
          </Link>{" "}
          or a{" "}
          <Link href="/services/landing-pages" className={linkClass}>
            landing page
          </Link>
          .
        </p>
      </Block>
    </PageShell>
  );
}

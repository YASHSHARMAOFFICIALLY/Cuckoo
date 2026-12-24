import Link from "next/link";
import PageShell from "@/components/PageShell";
import { ORG_ID } from "@/components/JsonLd";
import { Block, Bullets, linkClass } from "@/components/ui/Block";
import { usClientsFaq, type FaqItem } from "@/content/faq";
import { founder, pageMetadata, SITE_URL } from "@/content/site";

export const metadata = pageMetadata(
  "/about",
  "About cuckoo: the web studio run by Yash Sharma",
  "cuckoo (cuckoo.agency) is a small web studio run by Yash Sharma. It designs and builds Next.js landing pages and MVPs for startup founders.",
);

const schema = {
  "@type": "AboutPage",
  url: `${SITE_URL}/about`,
  name: "About cuckoo",
  mainEntity: { "@id": ORG_ID },
};

const faqs: FaqItem[] = [
  {
    q: "Who runs cuckoo?",
    k: "Yash Sharma, a software engineer.",
    a: " More about Yash and other projects at buildwithyash.com.",
  },
  {
    q: "What does cuckoo build?",
    k: "Landing pages, MVPs, web apps and AI integrations for startup founders.",
    a: " There is also a monthly retainer for ongoing design and development.",
  },
  usClientsFaq,
];

export default function AboutPage() {
  return (
    <PageShell
      crumbs={[{ name: "About", path: "/about" }]}
      title="About cuckoo"
      answer="cuckoo (cuckoo.agency) is a small web studio run by Yash Sharma. It designs and builds Next.js landing pages in 2–3 weeks and MVPs in 3–4 weeks for startup founders, including in the US. You pay 50% upfront and 50% at launch, and own 100% of the code, design files and accounts."
      schema={[schema]}
      faqs={faqs}
    >
      <Block title="Who you work with">
        <p>
          {founder.name} is a software engineer and the founder of cuckoo. Find Yash on{" "}
          <a href={founder.linkedin} className={linkClass}>LinkedIn</a>,{" "}
          <a href={founder.x} className={linkClass}>X</a>,{" "}
          <a href={founder.github} className={linkClass}>GitHub</a> and{" "}
          <a href={founder.site} className={linkClass}>buildwithyash.com</a>.
        </p>
      </Block>
      <Block title="What cuckoo builds">
        <ul className="space-y-3">
          <li>
            <Link href="/services/landing-pages" className={linkClass}>Landing pages</Link> in 2–3 weeks
          </li>
          <li>
            <Link href="/services/mvp-development" className={linkClass}>MVPs</Link> in 3–4 weeks
          </li>
          <li>Web apps and AI integrations</li>
          <li>
            <Link href="/services/monthly-retainer" className={linkClass}>Monthly retainers</Link> for teams that keep shipping
          </li>
        </ul>
      </Block>
      <Block title="How we work">
        <Bullets
          items={[
            "A firm timeline, agreed after a 15-minute call and before work starts",
            "Design signed off in Figma before any code is written",
            "Preview links every few days",
            "Code in your own GitHub from the first commit, deployed in your accounts",
          ]}
        />
      </Block>
      <Block title="Not to be confused with">
        <p>
          Several companies use the name Cuckoo. cuckoo.agency is not affiliated with Cuckoo Pte Ltd, the brand
          experience agency in Singapore, or Cuckoo Design in Salford, UK.
        </p>
      </Block>
    </PageShell>
  );
}

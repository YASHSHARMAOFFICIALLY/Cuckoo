import Link from "next/link";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
import Nav from "@/components/sections/Nav";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import FaqList from "@/components/ui/FaqList";
import type { FaqItem } from "@/content/faq";
import { SITE_URL } from "@/content/site";

type Crumb = { name: string; path: string };
type Props = {
  crumbs: Crumb[]; // from below Home to the current page
  title: string;
  answer: React.ReactNode; // the short direct answer under the H1
  schema?: object[];
  faqs?: FaqItem[];
  children: React.ReactNode;
};

function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-2 text-sm text-muted">
        {crumbs.map((c, i) => {
          const isCurrent = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex gap-2">
              {isCurrent ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <>
                  <Link href={c.path} className="underline underline-offset-4 hover:text-accent">
                    {c.name}
                  </Link>
                  <span aria-hidden>/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// Shared frame for every inner page: nav, breadcrumb, H1 + answer, content, FAQ, CTA, footer.
export default function PageShell({ crumbs, title, answer, schema = [], faqs, children }: Props) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  const nodes = [breadcrumbSchema(trail), ...schema];
  if (faqs) nodes.push(faqSchema(faqs));

  return (
    <>
      <JsonLd nodes={nodes} />
      <Nav />
      <main>
        <header className="wrap pt-28 pb-14 sm:pt-32 sm:pb-16">
          <Breadcrumbs crumbs={trail} />
          <h1 className="mt-6 max-w-5xl text-[2.5rem] leading-[1.05] font-bold tracking-[-0.04em] text-balance text-ink sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">{answer}</p>
        </header>
        {children}
        {faqs && (
          <section id="faq" className="wrap grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">Questions</h2>
            <FaqList faqs={faqs} openQuestion={faqs[0].q} />
          </section>
        )}
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

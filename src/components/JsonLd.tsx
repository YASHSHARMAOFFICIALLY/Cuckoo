import type { FaqItem } from "@/content/faq";
import { EMAIL, founder, SITE_URL } from "@/content/site";

export const ORG_ID = `${SITE_URL}/#org`;
const PERSON_ID = `${founder.site}/#person`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: founder.name,
  url: founder.site,
  jobTitle: "Founder of cuckoo",
  sameAs: [founder.x, founder.linkedin, founder.github],
};

const org = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "cuckoo",
  alternateName: "cuckoo.agency",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/og.png`,
  description: "Web studio that designs and builds Next.js landing pages and MVPs for startup founders.",
  disambiguatingDescription:
    "Web studio run by Yash Sharma at cuckoo.agency. Not affiliated with Cuckoo Pte Ltd (Singapore) or Cuckoo Design (Salford, UK).",
  founder: { "@id": PERSON_ID },
  email: EMAIL,
  areaServed: ["US", "GB", "IN"],
  sameAs: ["https://clutch.co/profile/cuckoo-agency", "https://github.com/YASHSHARMAOFFICIALLY/Cuckoo"],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "cuckoo",
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.k + f.a },
    })),
  };
}

export function serviceSchema(name: string, path: string, description: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: ["US", "GB", "IN"],
  };
}

// The site entity is on every page so each @id reference resolves within the page itself.
export default function JsonLd({ nodes = [] }: { nodes?: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": [org, person, website, ...nodes] };
  const html = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: html }} />;
}

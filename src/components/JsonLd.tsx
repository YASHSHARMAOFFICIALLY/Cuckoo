import { faqs } from "@/content/faq";

const url = "https://cuckoo.agency";
const org = {
  "@type": "Organization",
  "@id": `${url}/#organization`,
  name: "Cuckoo",
  url,
  logo: `${url}/icon.png`,
  sameAs: ["https://x.com/buildwithyash", "https://www.linkedin.com/in/buildwithyash/"],
};

const data = {
  "@context": "https://schema.org",
  "@graph": [
    org,
    { "@type": "WebSite", "@id": `${url}/#website`, url, name: "Cuckoo", publisher: { "@id": org["@id"] }, inLanguage: "en" },
    {
      "@type": "ProfessionalService",
      "@id": `${url}/#service`,
      name: "Cuckoo",
      url,
      image: `${url}/og.png`,
      description: "Agency that designs and builds landing pages, MVPs, web apps and AI integrations for founders.",
      serviceType: ["Landing page design and development", "MVP development", "Web app development", "AI integration", "Ongoing design and development retainer"],
      provider: { "@id": org["@id"] },
      email: "yashsharmaofficially@gmail.com",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.k + f.a } })),
    },
  ],
};

export default function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

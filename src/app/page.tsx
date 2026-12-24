import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { faqs } from "@/content/faq";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Ownership from "@/components/sections/Ownership";
import type { Metadata } from "next";
import Founder from "@/components/sections/Founder";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = { alternates: { canonical: "https://cuckoo.agency/" } };

export default function Home() {
  return (
    <>
      <JsonLd nodes={[faqSchema(faqs)]} />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />
        <Ownership />
        <Founder />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

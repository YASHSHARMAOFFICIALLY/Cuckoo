import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import JsonLd from "@/components/JsonLd";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Ownership from "@/components/sections/Ownership";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />
        <Ownership />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

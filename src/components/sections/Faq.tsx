import FaqList from "@/components/ui/FaqList";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/content/faq";

export default function Faq() {
  return (
    <section id="faq" className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
      <SectionHeading eyebrow="FAQ" title="Questions founders ask us." hl="founders" />
      <Reveal>
        <FaqList faqs={faqs} openQuestion="How does payment work?" />
      </Reveal>
    </section>
  );
}

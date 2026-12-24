import CallButton from "@/components/ui/CallButton";
import BriefLink from "@/components/ui/BriefLink";
import Reveal from "@/components/ui/Reveal";

export default function FinalCta() {
  return (
    <section id="contact" className="wrap pb-20 sm:pb-24">
      <Reveal className="flex flex-col items-center rounded-[2rem] bg-accent px-6 py-16 text-center text-white sm:py-20">
        <h2 className="max-w-xl text-3xl font-bold tracking-[-0.03em] text-balance sm:text-h2 sm:leading-[1.1] lg:text-[3.5rem]">
          Have something you want <span className="underline decoration-white/40 decoration-4 underline-offset-8">built</span>?
        </h2>
        <p className="mt-4 max-w-md text-lg text-pretty text-white/90">
          Book a free 15-minute call. We’ll talk through your idea and tell you exactly how we’d ship it.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3">
          <CallButton variant="light">Book a free 15-min call</CallButton>
          <BriefLink className="text-white" />
        </div>
      </Reveal>
    </section>
  );
}

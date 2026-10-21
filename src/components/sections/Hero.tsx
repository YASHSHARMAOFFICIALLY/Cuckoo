import CallButton from "@/components/ui/CallButton";

export default function Hero() {
  return (
    <section id="top" className="wrap flex min-h-svh flex-col justify-center pt-28 pb-16 sm:pt-32">
      <h1 className="fade-up max-w-[18ch] text-[3.25rem] leading-[0.98] font-bold tracking-[-0.05em] text-balance text-ink sm:text-7xl lg:text-8xl xl:text-[8.5rem]">
        Your idea, designed, built and <span className="hl">live in weeks</span>.
      </h1>
      <p className="fade-up mt-8 text-xl text-pretty text-muted [animation-delay:80ms] sm:text-2xl">
        We design and build landing pages and MVPs for founders, from first sketch to production.
      </p>
      <div className="fade-up mt-10 [animation-delay:160ms]">
        <CallButton className="w-full justify-center sm:w-auto sm:justify-start">Book a free 15-min call</CallButton>
      </div>
    </section>
  );
}

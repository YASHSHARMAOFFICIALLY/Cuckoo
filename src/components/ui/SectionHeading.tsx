import Reveal from "./Reveal";

type Props = { eyebrow: string; title: string; hl?: string; sub?: string };

// hl: the key phrase inside title, shown in accent with a soft underline.
export default function SectionHeading({ eyebrow, title, hl, sub }: Props) {
  const [before, after] = hl ? title.split(hl) : [title, ""];
  return (
    <Reveal className="max-w-4xl">
      <p className="text-sm font-semibold text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance text-ink sm:text-h2 sm:leading-[1.1] lg:text-[3.5rem]">
        {before}
        {hl && <span className="hl">{hl}</span>}
        {after}
      </h2>
      {sub && <p className="mt-4 text-lg text-pretty text-muted">{sub}</p>}
    </Reveal>
  );
}

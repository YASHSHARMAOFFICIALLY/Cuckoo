import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/content/projects";

export default function ProjectGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((p) => (
        <Reveal key={p.name} className="h-full">
          <Link href={p.page} className="group card lift flex h-full flex-col overflow-hidden">
            <div className="relative aspect-[1600/756] overflow-hidden border-b border-line bg-zinc-50">
              <Image
                src={p.src}
                alt={`${p.name} homepage`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-sm font-semibold text-accent">{p.tag}</p>
              <h3 className="mt-1 text-xl font-bold tracking-[-0.02em] text-ink">{p.name}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{p.caption}</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

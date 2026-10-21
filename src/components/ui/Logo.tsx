import Image from "next/image";
import Link from "next/link";

// 1516x776 source, shown at 2x its CSS height so the script stays sharp on retina and mobile.
export default function Logo({ className = "h-9", onClick, priority }: { className?: string; onClick?: () => void; priority?: boolean }) {
  return (
    <Link href="/" onClick={onClick} className="inline-flex shrink-0 items-center">
      <Image src="/cuckoo-logo.png" alt="Cuckoo" width={1516} height={776} priority={priority} sizes="96px" className={`${className} w-auto`} />
    </Link>
  );
}

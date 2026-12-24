import Image from "next/image";

export default function Screenshot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="wrap pb-14 sm:pb-16">
      <div className="card relative aspect-[1600/756] overflow-hidden">
        <Image src={src} alt={alt} fill preload sizes="(min-width: 1600px) 1500px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

import Image from "next/image";

interface SplitSectionProps {
  id?: string;
  imageSrc: string;
  imageAlt: string;
  aspectClass: string;
  children: React.ReactNode;
}

export default function SplitSection({
  id,
  imageSrc,
  imageAlt,
  aspectClass,
  children,
}: SplitSectionProps) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Le parent garde la place de l'image. */}
        <div className={`relative overflow-hidden rounded-2xl ${aspectClass}`}>
          <Image src={imageSrc} alt={imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

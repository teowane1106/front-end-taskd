import Image from "next/image";
import { partners } from "./homeContent";

export default function PartnerLogos() {
  return (
    <section aria-label="Accompagné par" className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 sm:py-10 lg:px-[48px]">
      <p className="text-sm text-muted">Accompagné par</p>
      {/* Un logo par partenaire du tableau. */}
      <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-5">
        {partners.map((partner) => (
          <li key={partner.id}>
            <Image
              src={partner.logo}
              alt={partner.name}
              width={120}
              height={40}
              className="h-8 w-auto object-contain opacity-90"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

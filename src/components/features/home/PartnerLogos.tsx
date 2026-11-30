import Image from "next/image";
import { partners } from "./homeContent";

export default function PartnerLogos() {
  return (
    <section aria-label="Accompagné par" className="mt-16">
      <p className="text-sm text-white/70">Accompagné par</p>
      {/* Un logo par partenaire du tableau. */}
      <ul className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-5">
        {partners.map((partner) => (
          <li key={partner.id}>
            <Image
              src={partner.logo}
              alt={partner.name}
              width={120}
              height={40}
              className="h-8 w-auto object-contain"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

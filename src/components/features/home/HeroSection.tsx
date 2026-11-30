import Image from "next/image";
import Button from "@/components/ui/button";
import PartnerLogos from "./PartnerLogos";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Une photo derrière le texte. */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-background.jpg"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Déléguez facilement les tâches n&apos;importe quand et n&apos;importe où
        </h1>
        <p className="mt-6 max-w-xl text-base text-white/90 sm:text-lg">
          Soyez moins acculés par vos tâches !
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/delegueur/offres/nouvelle" variant="primary" size="lg">
            Déléguer une tâche
          </Button>
          <Button href="/offres" variant="outlineLight" size="lg">
            Trouver une tâche
          </Button>
        </div>

        <PartnerLogos />
      </div>
    </section>
  );
}

import Image from "next/image";
import Button from "@/components/ui/button";

// Page publique de présentation de la délégation.
export default function DeleguerPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1360px] px-[clamp(20px,3vw,48px)] py-14 text-center sm:py-20">
        <h1 className="text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
          Déléguez vos tâches, restez productif
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing
          <br className="hidden sm:block" />
          at convallis justo, pellentesque aliquet.
        </p>
        <div className="mt-8 flex justify-center">
          {/* Route provisoire vers le parcours de création. */}
          <Button href="/delegueur/offres/nouvelle" variant="primary" size="lg">
            Créer une offre
          </Button>
        </div>
        <div className="mt-12 flex justify-center">
          <Image
            src="/assets/illustrations/smartphone-person-illustration.png"
            alt="Illustration d'une personne devant un smartphone"
            width={920}
            height={520}
            className="h-auto w-full max-w-4xl"
            priority
          />
        </div>
      </section>
    </main>
  );
}

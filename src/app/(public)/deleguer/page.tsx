import Image from "next/image";
import Button from "@/components/ui/button";

// Maquette 5 : page d'entrée, titre centré, bouton puis illustration.
export default function DeleguerPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1360px] px-[clamp(20px,3vw,48px)] py-14 text-center sm:py-20">
        <h1 className="text-2xl font-extrabold text-title sm:text-3xl lg:text-4xl">
          Déléguez vos tâches, restez productif
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-copy sm:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing
          <br className="hidden sm:block" />
          at convallis justo, pellentesque aliquet.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/delegueur/offres/nouvelle" size="lg" className="w-full max-w-sm">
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

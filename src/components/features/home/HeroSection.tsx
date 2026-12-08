import Image from "next/image";
import Button from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 pt-4 sm:px-6 sm:pt-6 lg:px-[48px]">
      <div className="relative overflow-hidden rounded-2xl bg-ink">
        {/* Une photo derrière le texte. */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-background.jpg"
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 1360px) 100vw, 1360px"
            className="object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/5" />
        </div>

        <div className="relative flex min-h-[360px] items-center px-5 py-12 sm:min-h-[500px] sm:px-12 lg:min-h-[560px] lg:px-16">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-[56px]">
              Déléguez facilement les tâches n&apos;importe quand et n&apos;importe où
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/90 sm:text-lg">
              Soyez moins acculés par vos tâches !
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button href="/delegueur/offres/nouvelle" variant="primary" size="lg">
                Déléguer une tâche
              </Button>
              <Button href="/offres" variant="outlineLight" size="lg">
                Trouver une tâche
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

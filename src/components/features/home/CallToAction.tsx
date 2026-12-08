import Image from "next/image";
import Button from "@/components/ui/button";

// Un bandeau sombre avec un seul bouton.
export default function CallToAction() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-ink px-5 py-10 sm:px-12 sm:py-14 lg:px-16">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-background.jpg"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        </div>

        <div className="relative max-w-2xl">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Donnez des tâches et gagnez en temps et en productivité
          </h2>
          <div className="mt-8">
            <Button href="/delegueur/offres/nouvelle" variant="primary" size="lg">
              Déléguer une tâche
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

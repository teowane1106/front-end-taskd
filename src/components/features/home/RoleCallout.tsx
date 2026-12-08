import Button from "@/components/ui/button";

export default function RoleCallout() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-brand bg-mist px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold leading-tight text-ink sm:text-3xl">
            Faites partie des professionnels les plus sollicités
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft/80 sm:text-base">
            Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez.
          </p>
        </div>
        {/* Le bouton est toujours affiché. */}
        <Button href="/register" variant="primary" size="lg">
          Trouver une tâche
        </Button>
      </div>
    </section>
  );
}

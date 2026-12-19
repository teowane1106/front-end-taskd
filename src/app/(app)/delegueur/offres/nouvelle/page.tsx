import PublicPageShell from "@/components/layout/PublicPageShell";
import CreateOfferContent from "@/components/features/task-wizard/CreateOfferContent";

// Maquette 8 : point d'entrée du parcours, centré comme sur le SVG.
export default function NouvelleOffrePage() {
  return (
    <PublicPageShell active="Déléguer une tâche">
      <div className="space-y-10">
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-title sm:text-3xl lg:text-4xl">
            Associez une ou plusieurs tâches
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-copy sm:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing
            <br className="hidden sm:block" />
            at convallis justo, pellentesque aliquet.
          </p>
        </div>
        <CreateOfferContent />
      </div>
    </PublicPageShell>
  );
}

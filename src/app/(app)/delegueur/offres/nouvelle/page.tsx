import PublicPageShell from "@/components/layout/PublicPageShell";
import CreateOfferContent from "@/components/features/task-wizard/CreateOfferContent";

// Page provisoire : création d'offre.
export default function NouvelleOffrePage() {
  return (
    <PublicPageShell active="Déléguer une tâche">
      <div className="space-y-10">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-navy sm:text-5xl">
            Associez une ou plusieurs tâches
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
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

import Link from "next/link";
import type { MockProfileOption } from "@/data/mock-profiles";
import ProfileOptionItem from "./ProfileOptionItem";

interface ProfileWizardCardProps {
  options: MockProfileOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  onAddProfile: () => void;
  previousHref: string;
  onNext: () => void;
}

// Carte droite : choix de profil + actions du parcours.
export default function ProfileWizardCard({
  options,
  selectedId,
  onSelect,
  onAddProfile,
  previousHref,
  onNext,
}: ProfileWizardCardProps) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-10 lg:p-12">
      <div className="space-y-4">
        {options.map((option, index) => (
          <ProfileOptionItem
            key={option.id}
            option={option}
            index={index}
            isSelected={selectedId === option.id}
            onSelect={onSelect}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onAddProfile}
        className="mt-8 inline-flex rounded-md border border-primary px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-surface-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Ajouter un profil
      </button>

      {/* Actions bas de carte : sur mobile on empile, sur desktop côte à côte. */}
      <div className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2">
        <Link
          href={previousHref}
          className="inline-flex items-center justify-center rounded-md border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-surface-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Précédent
        </Link>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Suivant
        </button>
      </div>
    </section>
  );
}

import Icon from "@/components/ui/icon";
import type { MockProfileOption } from "@/data/mock-profiles";

interface ProfileOptionItemProps {
  option: MockProfileOption;
  index: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

// Une ligne cliquable : numéro, nom du profil, flèche décorative.
export default function ProfileOptionItem({
  option,
  index,
  isSelected,
  onSelect,
}: ProfileOptionItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(option.id)}
      aria-pressed={isSelected}
      className={`flex w-full items-stretch overflow-hidden rounded-md border text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        isSelected ? "border-primary" : "border-[#dceff7] hover:border-primary/60"
      }`}
    >
      <span className="flex w-20 shrink-0 items-center justify-center bg-[#dff1fb] text-xl font-semibold text-navy">
        {index + 1}
      </span>

      <span className="flex min-w-0 flex-1 items-center justify-between gap-4 bg-[#eef8fd] px-5 py-5 text-lg font-semibold text-navy">
        <span className="min-w-0">{option.label}</span>
        {/* Flèche décorative (décision confirmée). */}
        <Icon name="arrowRight" className="h-5 w-5 shrink-0 text-navy/60" />
      </span>
    </button>
  );
}

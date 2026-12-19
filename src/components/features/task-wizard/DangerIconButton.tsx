import Icon from "@/components/ui/icon";

interface DangerIconButtonProps {
  label: string;
  onClick: () => void;
}

// La croix rouge ronde de la maquette (fichier ou réponse).
export default function DangerIconButton({ label, onClick }: DangerIconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-danger text-danger hover:bg-peach-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-danger"
    >
      <Icon name="close" className="h-3.5 w-3.5" />
    </button>
  );
}

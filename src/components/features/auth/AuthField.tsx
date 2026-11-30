import Input from "@/components/ui/input";
import type { AuthFieldData } from "./authContent";

// Le champ reçu depuis le fichier de données.
interface AuthFieldProps {
  field: AuthFieldData;
}

// Un label et son champ, toujours ensemble.
export default function AuthField({ field }: AuthFieldProps) {
  // Les champs "full" prennent toute la largeur.
  const spanClass = field.layout === "full" ? "sm:col-span-2" : "";

  return (
    <div className={`flex flex-col gap-2 ${spanClass}`}>
      {/* Cliquer sur le texte donne le focus au champ. */}
      <label htmlFor={field.id} className="text-xs font-medium text-ink">
        {field.label}
      </label>
      <Input
        id={field.id}
        name={field.name}
        type={field.type}
        placeholder={field.placeholder}
        autoComplete={field.autoComplete}
        required
      />
    </div>
  );
}

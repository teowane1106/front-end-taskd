import { cvSaveButtonClass } from "./cvFieldClasses";

interface CvSaveActionProps {
  error: string;
  success: string;
  isSaving: boolean;
}

// Messages de retour et bouton « Enregistrer » de la colonne droite.
export default function CvSaveAction({
  error,
  success,
  isSaving,
}: CvSaveActionProps) {
  return (
    <>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="text-sm text-brand-dark">
          {success}
        </p>
      )}
      <button type="submit" disabled={isSaving} className={cvSaveButtonClass}>
        {isSaving ? "Enregistrement..." : "Enregistrer"}
      </button>
    </>
  );
}

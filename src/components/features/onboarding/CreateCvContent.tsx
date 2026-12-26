"use client";

import CollaboratorGuard from "./CollaboratorGuard";
import CvForm from "./CvForm";

// Contenu de la page « Créer votre CV » (maquette 26), réservé aux collaborateurs.
export default function CreateCvContent() {
  return (
    <CollaboratorGuard>
      <CvForm />
    </CollaboratorGuard>
  );
}

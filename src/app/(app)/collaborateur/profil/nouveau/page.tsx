import { redirect } from "next/navigation";

// Ancien emplacement provisoire : la création de CV vit désormais sur /collaborateur/cv.
export default function NouveauProfilPage() {
  redirect("/collaborateur/cv");
}

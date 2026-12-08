import AuthPageShell from "@/components/layout/AuthPageShell";
import OfferListContent from "@/components/features/offers/OfferListContent";

// Page provisoire : liste des offres côté collaborateur.
export default function CollaborateurOffersPage() {
  return (
    <AuthPageShell activeLabel="Mes offres">
      <OfferListContent />
    </AuthPageShell>
  );
}

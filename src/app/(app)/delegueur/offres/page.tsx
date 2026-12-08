import AuthPageShell from "@/components/layout/AuthPageShell";
import OffersDashboardContent from "@/components/features/offers/OffersDashboardContent";

// Page provisoire : tableau des offres du délégueur.
export default function DelegueurOffersPage() {
  return (
    <AuthPageShell activeLabel="Mes offres">
      <OffersDashboardContent />
    </AuthPageShell>
  );
}

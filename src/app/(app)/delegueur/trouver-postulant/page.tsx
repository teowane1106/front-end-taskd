import AuthPageShell from "@/components/layout/AuthPageShell";
import DiscoveryOffersContent from "@/components/features/offers/DiscoveryOffersContent";

// Page provisoire : découverte d'offres / postulants.
export default function TrouverPostulantPage() {
  return (
    // "Mes offres" est visuellement actif dans la capture ; à confirmer côté produit.
    <AuthPageShell activeLabel="Mes offres">
      <DiscoveryOffersContent />
    </AuthPageShell>
  );
}

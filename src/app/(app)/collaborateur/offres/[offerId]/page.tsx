import AuthPageShell from "@/components/layout/AuthPageShell";
import OfferDetailContent from "@/components/features/offers/OfferDetailContent";

export const instant = false;

// Détail d'une offre côté collaborateur.
export default async function CollaborateurOfferDetailPage({
  params,
}: {
  params: Promise<{ offerId: string }>;
}) {
  const { offerId } = await params;
  void offerId;

  return (
    // "Mes offres" est visuellement actif dans la capture ; à confirmer côté produit.
    <AuthPageShell activeLabel="Mes offres">
      <OfferDetailContent />
    </AuthPageShell>
  );
}

import AuthPageShell from "@/components/layout/AuthPageShell";

export const instant = false;

// Page provisoire : détail d'une offre côté délégueur.
export default async function DelegueurOfferDetailPage({
  params,
}: {
  params: Promise<{ offerId: string }>;
}) {
  const { offerId } = await params;

  return (
    <AuthPageShell activeLabel="Mes offres">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-navy">Détail de l’offre</h1>
        <p className="text-sm text-muted">
          Cette page utilise la route provisoire <span className="font-medium text-navy">{offerId}</span>. Le contenu détaillé sera branché plus tard.
        </p>
      </section>
    </AuthPageShell>
  );
}

import AuthPageShell from "@/components/layout/AuthPageShell";
import PosterProfileContent from "@/components/features/offers/PosterProfileContent";

export const instant = false;

// Profil d'un postulant vu par le délégueur.
export default async function CandidateProfilePage({
  params,
}: {
  params: Promise<{ offerId: string; candidateId: string }>;
}) {
  const { offerId, candidateId } = await params;
  void offerId;

  return (
    <AuthPageShell activeLabel="Mes offres">
      <PosterProfileContent candidateId={candidateId} />
    </AuthPageShell>
  );
}

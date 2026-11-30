// Page provisoire : Détail du candidat (délégueur).
export default async function Page({
  params,
}: {
  params: Promise<{ offerId: string; candidateId: string }>;
}) {
  void params;
  return <h1>Détail du candidat (délégueur)</h1>;
}

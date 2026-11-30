// Page provisoire : Détail de l'offre (collaborateur).
export default async function Page({
  params,
}: {
  params: Promise<{ offerId: string }>;
}) {
  void params;
  return <h1>Détail de l&apos;offre (collaborateur)</h1>;
}

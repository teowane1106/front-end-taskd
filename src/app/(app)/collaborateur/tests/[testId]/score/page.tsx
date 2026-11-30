// Page provisoire : Score du test (collaborateur).
export default async function Page({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  void params;
  return <h1>Score du test (collaborateur)</h1>;
}

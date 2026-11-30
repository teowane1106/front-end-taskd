// Page provisoire : Test (collaborateur).
export default async function Page({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  void params;
  return <h1>Test (collaborateur)</h1>;
}

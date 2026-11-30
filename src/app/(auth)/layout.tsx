// Le fond gris clair pour les pages connexion et inscription.
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="min-h-screen bg-neutral-50">{children}</main>;
}

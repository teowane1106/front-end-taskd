import Footer from "./Footer";
import PageContainer from "./PageContainer";
import PublicNavbar from "./PublicNavbar";

interface PublicPageShellProps {
  children: React.ReactNode;
  active?: string;
}

// Le cadre des pages publiques de délégation : menu, contenu et pied de page.
export default function PublicPageShell({
  children,
  active,
}: PublicPageShellProps) {
  return (
    <>
      <PublicNavbar active={active} />
      <main className="flex-1 bg-white">
        <PageContainer className="py-10 sm:py-16">{children}</PageContainer>
      </main>
      <Footer />
    </>
  );
}

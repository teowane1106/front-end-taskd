import Footer from "./Footer";
import PageContainer from "./PageContainer";
import PublicNavbar from "./PublicNavbar";

interface PublicPageShellProps {
  children: React.ReactNode;
  active?: string;
  canvas?: boolean;
}

// Le cadre des pages publiques de délégation : menu, contenu et pied de page.
export default function PublicPageShell({
  children,
  active,
  canvas = false,
}: PublicPageShellProps) {
  return (
    <>
      <PublicNavbar active={active} className={canvas ? "bg-canvas" : undefined} />
      <main className={`flex-1 ${canvas ? "bg-canvas" : "bg-white"}`}>
        <PageContainer className="py-10 sm:py-14">{children}</PageContainer>
      </main>
      <Footer />
    </>
  );
}

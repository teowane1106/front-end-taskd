import AuthenticatedHeader from "./AuthenticatedHeader";
import Footer from "./Footer";
import PageContainer from "./PageContainer";

interface AuthPageShellProps {
  children: React.ReactNode;
  variant?: "default" | "quiz";
  activeLabel?: string;
  background?: "mist" | "white";
}

// Le cadre commun des pages connectées : menu, contenu et pied de page.
export default function AuthPageShell({
  children,
  variant = "default",
  activeLabel,
  background = "mist",
}: AuthPageShellProps) {
  return (
    <>
      <AuthenticatedHeader variant={variant} activeLabel={activeLabel} />
      <main className={`min-h-[60vh] flex-1 ${background === "mist" ? "bg-neutral-50" : "bg-white"}`}>
        <PageContainer className="py-8 sm:py-12">{children}</PageContainer>
      </main>
      <Footer />
    </>
  );
}

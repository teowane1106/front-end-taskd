import Link from "next/link";
import Button from "@/components/ui/button";
import TaskdLogo from "@/components/ui/taskd-logo";

// Les trois liens du menu du site public.
const navigation = [
  { label: "Chercher une tâche", href: "/offres" },
  { label: "Déléguer une tâche", href: "/deleguer" },
  { label: "Pourquoi TaskD", href: "/#pourquoi-taskd" },
];

interface PublicNavbarProps {
  active?: string;
  className?: string;
}

// Le menu affiché en haut des pages publiques.
export default function PublicNavbar({ active, className }: PublicNavbarProps) {
  return (
    <header className={`w-full ${className ?? "bg-white"}`}>
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-[48px]">
        {/* Le logo ramène à la page d'accueil. */}
        <Link href="/" aria-label="TaskD, retour à l'accueil" className="shrink-0 text-primary">
          <TaskdLogo className="h-7 w-auto" />
        </Link>

        {/* Sur mobile, le menu passe à la ligne. */}
        <nav aria-label="Navigation principale" className="order-3 w-full md:order-none md:w-auto">
          {/* Un <li> par lien du tableau. */}
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted md:gap-x-8">
            {navigation.map((item) => {
              // Le lien de la page en cours est bleu comme sur les maquettes.
              const isActive = item.label === active;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`transition-colors hover:text-primary focus-visible:text-primary ${
                      isActive ? "font-semibold text-primary" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Les deux boutons d'accès à l'application. */}
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-flex">
            <Button href="/register" variant="outlineDark">
              S&apos;inscrire
            </Button>
          </span>
          <Button href="/login" variant="primary" size="md" className="sm:h-11 sm:px-5 sm:text-base">
            Se connecter
          </Button>
        </div>
      </div>
    </header>
  );
}

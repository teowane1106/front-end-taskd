import Link from "next/link";
import Button from "@/components/ui/button";

// Les trois liens du menu du site public.
const navigation = [
  { label: "Chercher une tâche", href: "/offres" },
  { label: "Déléguer une tâche", href: "/delegueur/offres/nouvelle" },
  { label: "Pourquoi TaskD", href: "/#pourquoi-taskd" },
];

// Le menu affiché en haut des pages publiques.
export default function PublicNavbar() {
  return (
    <header className="w-full bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        {/* Le logo ramène à la page d'accueil. */}
        <Link href="/" className="text-2xl font-bold text-ink">
          Task<span className="text-brand">D</span>
        </Link>

        {/* Sur mobile, le menu passe à la ligne. */}
        <nav aria-label="Navigation principale" className="order-3 w-full md:order-none md:w-auto">
          {/* Un <li> par lien du tableau. */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft md:gap-x-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-brand focus-visible:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Les deux boutons d'accès à l'application. */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <Button href="/register" variant="outlineDark">
              S&apos;inscrire
            </Button>
          </span>
          <Button href="/login" variant="primary">
            Se connecter
          </Button>
        </div>
      </div>
    </header>
  );
}

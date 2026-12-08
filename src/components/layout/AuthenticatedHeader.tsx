import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/ui/icon";

interface AuthenticatedHeaderProps {
  // Deux variantes visibles dans les maquettes : une avec « Trouver un postulant », l'autre avec « Mes tests ».
  variant?: "default" | "quiz";
  activeLabel?: string;
}

// Le menu de l'espace connecté, différent du menu public.
export default function AuthenticatedHeader({
  variant = "default",
  activeLabel = "Mes offres",
}: AuthenticatedHeaderProps) {
  const links = [
    { label: "Mes offres", href: "/delegueur/offres" },
    {
      label: variant === "quiz" ? "Mes tests" : "Trouver un postulant",
      href: variant === "quiz" ? "/collaborateur/tests" : "/delegueur/trouver-postulant",
    },
    { label: "Suivi de tâches", href: "/delegueur/suivi" },
    { label: "Historiques", href: "/delegueur/historique" },
  ];

  return (
    <header className="w-full bg-white">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,3vw,48px)] py-4">
        <Link href="/" aria-label="TaskD, retour à l'accueil">
          <Image
            src="/assets/logos/taskd-logo-blue-variant.png"
            alt="TaskD"
            width={78}
            height={26}
          />
        </Link>

        <nav aria-label="Navigation de l'espace connecté" className="order-3 w-full md:order-none md:w-auto">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted md:gap-x-8">
            {links.map((link) => {
              const isActive = link.label === activeLabel;
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`transition-colors hover:text-primary focus-visible:text-primary ${
                      isActive ? "font-semibold text-primary" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Les trois icônes de droite, reprises des maquettes. */}
        <div className="flex items-center gap-4 text-ink">
          <Link href="/messagerie" aria-label="Messagerie" className="hover:text-primary">
            <Icon name="mail" />
          </Link>
          <Link href="/notifications" aria-label="Notifications" className="hover:text-primary">
            <Icon name="bell" />
          </Link>
          <Link href="/parametres" aria-label="Mon compte" className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted hover:text-primary">
            <Icon name="user" className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

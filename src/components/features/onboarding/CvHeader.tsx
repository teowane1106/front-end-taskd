import Link from "next/link";
import Icon from "@/components/ui/icon";

// En-tête de la page : retour, titre et sous-titre de la maquette 26.
export default function CvHeader() {
  return (
    <header>
      <Link
        href="/collaborateur/profil"
        className="inline-flex items-center gap-2 text-lg font-bold text-title transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Icon name="arrowLeft" className="h-5 w-5" />
        Retour
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold text-title sm:text-4xl">
        Créer votre CV
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-copy sm:text-xl">
        Compléter votre CV vous permettra de vous positionner auprès d’un
        délégueur de tâche
      </p>
    </header>
  );
}

import Link from "next/link";

// Page provisoire : ajout d'un profil (maquette à fournir).
export default function NouveauProfilPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-[48px]">
        <Link href="/collaborateur/profil" className="text-sm font-medium text-primary hover:text-brand-dark">
          Retour au profil
        </Link>
        <h1 className="mt-6 text-3xl font-bold text-navy">Ajouter un profil</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
          Cette page est un emplacement provisoire. Le contenu sera implémenté à partir de la maquette
          que vous fournirez.
        </p>
      </div>
    </main>
  );
}

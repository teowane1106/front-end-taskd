import Image from "next/image";
import Link from "next/link";

// Le contenu du résultat du quiz.
export default function QuizResultContent() {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <Image
        src="/assets/decorative/gold-laurel-wreath.png"
        alt="Couronne de laurier"
        width={420}
        height={360}
        className="mx-auto h-auto w-full max-w-md"
      />
      <p className="mt-6 text-2xl font-bold text-navy">Votre score:</p>
      <p className="mt-2 text-5xl font-bold sm:text-6xl">
        <span className="text-primary">65</span>
        <span className="text-navy">/100</span>
      </p>
      <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted">
        Le score est en pourcentage.
        <br />
        Si votre score dépasse 50% des résultats vous avez de
        <br className="hidden sm:block" />
        forte chances d’être recruté. L’offreur vous fera un
        <br className="hidden sm:block" />
        retour si il vous sélection dans tout les cas.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link href="/" className="inline-flex w-full items-center justify-center rounded-md border border-primary px-8 py-3 text-sm font-medium text-primary sm:w-auto">
          Retour à l’accueil
        </Link>
        <Link href="/collaborateur/offres" className="inline-flex w-full items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-white sm:w-auto">
          Retour aux offres
        </Link>
      </div>
    </div>
  );
}

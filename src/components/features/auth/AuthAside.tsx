import Image from "next/image";
import Link from "next/link";
import TaskdLogo from "@/components/ui/taskd-logo";

// Les textes et l'image reçus depuis la page.
interface AuthAsideProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageHeight?: number;
}

// La colonne de gauche : logo, retour, titre, texte et image.
export default function AuthAside({
  title,
  description,
  imageSrc,
  imageAlt,
  imageHeight = 727,
}: AuthAsideProps) {
  return (
    <section className="flex flex-col items-start">
      {/* Logo TaskD (référence SVG). */}
      <Link href="/" aria-label="TaskD, retour à l'accueil" className="mb-5 text-primary">
        <TaskdLogo className="h-7 w-auto" />
      </Link>

      {/* Le lien "Retour" ramène à l'accueil. */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand focus-visible:text-brand"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <path
            d="m8 4-5 5 5 5M3 9h13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Retour
      </Link>

      <h1 className="mt-8 text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-md text-base text-ink-soft">{description}</p>

      {/* La hauteur change selon l'image choisie. Masquée sur très petit écran pour prioriser le formulaire. */}
      <div className="mt-8 hidden w-full max-w-xl sm:block">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={590}
          height={imageHeight}
          priority
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/icon";

interface ProfileIntroProps {
  backHref: string;
}

// Colonne gauche : retour, titre, texte et illustration.
export default function ProfileIntro({ backHref }: ProfileIntroProps) {
  return (
    <section>
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-sm text-navy transition-colors hover:text-primary focus-visible:text-primary"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
        Retour
      </Link>

      <h1 className="mt-8 text-4xl font-bold text-navy sm:text-5xl">
        Completez votre profil
      </h1>

      <p className="mt-5 max-w-md text-sm leading-7 text-muted">
        Compléter votre profil vous permettra de vous positionner auprès d&apos;un
        délégueur de tâche
      </p>

      <div className="mt-10 flex justify-center lg:justify-start">
        <Image
          src="/assets/illustrations/cv-profile-documents-illustration.png"
          alt="Illustration de documents de profil"
          width={520}
          height={360}
          className="h-auto w-full max-w-[520px]"
          priority
        />
      </div>
    </section>
  );
}

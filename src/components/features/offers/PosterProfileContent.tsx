import Link from "next/link";
import Icon from "@/components/ui/icon";
import { applicants } from "@/data/mock-profiles";
import ApplicantSummaryCard from "./ApplicantSummaryCard";
import ApplicantReviewsCard from "./ApplicantReviewsCard";
import ApplicantPortfolioCard from "./ApplicantPortfolioCard";

interface PosterProfileContentProps {
  candidateId: string;
}

// La fiche d'un postulant vue par le délégueur.
export default function PosterProfileContent({
  candidateId,
}: PosterProfileContentProps) {
  // On cherche le postulant demandé ; à défaut, on affiche le premier.
  const applicant =
    applicants.find((item) => item.id === candidateId) ?? applicants[0];

  return (
    <div className="space-y-6">
      <Link
        href="/delegueur/offres"
        className="inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-primary"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
        Retour
      </Link>

      <ApplicantSummaryCard applicant={applicant} />

      {/* Deux colonnes sur grand écran : avis à gauche, portfolio à droite. */}
      <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <ApplicantReviewsCard />
        <ApplicantPortfolioCard />
      </div>
    </div>
  );
}

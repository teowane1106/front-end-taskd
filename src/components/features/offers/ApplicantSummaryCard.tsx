import Image from "next/image";
import Button from "@/components/ui/button";
import Icon from "@/components/ui/icon";
import type { MockApplicant } from "@/data/mock-profiles";
import ApplicantStatsGrid from "./ApplicantStatsGrid";
import QuizScoreRing from "./QuizScoreRing";

interface ApplicantSummaryCardProps {
  applicant: MockApplicant;
}

// La carte d'identité du postulant : photo, coordonnées, actions et chiffres.
export default function ApplicantSummaryCard({
  applicant,
}: ApplicantSummaryCardProps) {
  return (
    <section className="rounded-card bg-white p-5 shadow-sm sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <Image
            src={applicant.avatar}
            alt={`Photo de ${applicant.name}`}
            width={148}
            height={148}
            className="h-28 w-28 rounded-full object-cover ring-4 ring-border-soft sm:h-36 sm:w-36"
          />
          <div>
            <h1 className="text-2xl font-bold text-navy sm:text-4xl">
              {applicant.name}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <Icon name="briefcase" className="h-4 w-4" />
              {applicant.role}
            </p>
            {applicant.email && (
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <Icon name="mail" className="h-4 w-4" />
                {applicant.email}
              </p>
            )}
            {applicant.phone && (
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <Icon name="phone" className="h-4 w-4" />
                {applicant.phone}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <QuizScoreRing value={applicant.score} />
        </div>
      </div>

      {/* Les trois actions visibles dans la maquette. */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button variant="primary" size="lg" className="w-full rounded-button! sm:w-60">
          Accepter
        </Button>
        <Button variant="steel" size="lg" className="w-full rounded-button! sm:w-60">
          Nouveau quiz
        </Button>
        <Button variant="outlineBlue" size="lg" className="w-full rounded-button! sm:w-60">
          Refuser
        </Button>
      </div>

      <div className="mt-8">
        <ApplicantStatsGrid />
      </div>
    </section>
  );
}

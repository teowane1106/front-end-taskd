import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/icon";
import ScoreRing from "./ScoreRing";
import type { MockApplicant } from "@/data/mock-profiles";

interface ApplicantCardProps {
  applicant: MockApplicant;
  href: string;
}

// La carte d'un postulant dans la grille.
export default function ApplicantCard({ applicant, href }: ApplicantCardProps) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <Image src={applicant.avatar} alt="" width={72} height={72} className="h-16 w-16 rounded-xl object-cover" />
          <div>
            <h3 className="text-lg font-semibold text-navy">{applicant.name}</h3>
            <p className="mt-1 flex items-center gap-2 text-sm text-muted">
              <Icon name="user" className="h-4 w-4" />
              {applicant.role}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <span className="text-sun"><Icon name="star" className="h-4 w-4" /></span>
              <span className="font-medium text-navy">{applicant.rating}</span>
              {applicant.reviews}
            </p>
          </div>
        </div>
        <ScoreRing value={applicant.score} />
      </div>
      <p className="mt-5 text-sm leading-7 text-muted">{applicant.description}</p>
      <Link href={href} className="mt-5 inline-flex w-full items-center justify-center rounded-md border border-primary px-4 py-3 text-sm font-medium text-primary hover:bg-surface-blue">
        Voir plus
      </Link>
    </article>
  );
}

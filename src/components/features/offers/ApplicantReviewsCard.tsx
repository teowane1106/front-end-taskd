import Image from "next/image";
import Icon from "@/components/ui/icon";
import { applicantReviews } from "@/data/mock-profiles";
import type { MockApplicantReview } from "@/data/mock-profiles";

// Une ligne d'avis : avatar, auteur, note et commentaire.
function ReviewRow({ review }: { review: MockApplicantReview }) {
  return (
    <article className="flex gap-4 border-b border-border-soft pb-5 last:border-0 last:pb-0">
      <Image
        src={review.avatar}
        alt={`Photo de ${review.name}`}
        width={46}
        height={46}
        className="h-11 w-11 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 text-sm">
          <span className="font-semibold text-navy">{review.name}</span>
          <span className="text-border-soft">|</span>
          <span className="text-muted">{review.role}</span>
          <span className="ml-auto text-xs text-muted">{review.date}</span>
        </div>
        <p
          className="mt-1 text-sm text-gold"
          aria-label={`${review.rating} étoiles sur 5`}
        >
          {"★".repeat(review.rating)}
          {"☆".repeat(5 - review.rating)}
        </p>
        <p className="mt-2 text-sm leading-6 text-muted">{review.comment}</p>
      </div>
    </article>
  );
}

// La carte « Notes et avis » de la colonne de gauche.
export default function ApplicantReviewsCard() {
  return (
    <section className="rounded-card bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center gap-3 border-b border-border-soft pb-4">
        <h2 className="text-xl font-semibold text-navy sm:text-2xl">Notes et avis</h2>
        <span className="text-sm text-muted">(54 avis)</span>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-sun-soft px-2 py-1 text-xs font-semibold text-navy">
          <Icon name="star" className="h-3 w-3 text-gold" />
          4.0
        </span>
      </div>

      {/* La liste défile toute seule pour garder la même hauteur que le portfolio. */}
      <div className="mt-4 max-h-120 space-y-5 overflow-y-auto pr-2">
        {applicantReviews.map((review) => (
          <ReviewRow key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
}

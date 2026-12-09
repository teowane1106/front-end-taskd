import Icon, { type IconName } from "@/components/ui/icon";
import { applicantStats } from "@/data/mock-profiles";
import type { MockApplicantStat } from "@/data/mock-profiles";

// Une couleur de carte, une couleur de rond et une icône par statistique.
const statStyles: Record<
  MockApplicantStat["tone"],
  { card: string; circle: string; icon: IconName }
> = {
  mint: { card: "bg-mint-soft", circle: "bg-mint-strong", icon: "check" },
  cream: { card: "bg-cream-soft", circle: "bg-sun-strong", icon: "star" },
  peach: { card: "bg-peach-soft", circle: "bg-peach-strong", icon: "clock" },
};

// Les trois chiffres affichés sous les actions du postulant.
export default function ApplicantStatsGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {applicantStats.map((stat) => {
        const style = statStyles[stat.tone];
        return (
          <article
            key={stat.id}
            className={`flex items-center gap-4 rounded-tile p-5 ${style.card}`}
          >
            <span
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white ${style.circle}`}
            >
              <Icon name={style.icon} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-2xl font-bold text-navy sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

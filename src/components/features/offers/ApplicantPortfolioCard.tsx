import Button from "@/components/ui/button";
import { applicantExperiences, applicantFormations } from "@/data/mock-profiles";
import type { MockTimelineItem } from "@/data/mock-profiles";

interface TimelineProps {
  title: string;
  items: MockTimelineItem[];
}

// Un groupe du portfolio : un titre et une liste de dates.
function Timeline({ title, items }: TimelineProps) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wide text-primary">{title}</h3>
      <div className="mt-4 space-y-4 border-l-2 border-border-soft pl-4">
        {items.map((item) => (
          <div key={item.id}>
            <p className="font-semibold text-navy">{item.title}</p>
            <p className="text-sm text-muted">{item.subtitle}</p>
            <p className="text-xs text-muted">{item.period}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// La carte « Portfolio » de la colonne de droite.
export default function ApplicantPortfolioCard() {
  return (
    <section className="flex flex-col rounded-card bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft pb-4">
        <h2 className="text-xl font-semibold text-navy sm:text-2xl">Portfolio</h2>
        <Button variant="outlineBlue" size="lg" className="w-full rounded-button! sm:w-60">
          Télécharger CV
        </Button>
      </div>

      <div className="mt-5 max-h-120 space-y-6 overflow-y-auto pr-2">
        <Timeline title="Expériences professionnelles" items={applicantExperiences} />
        <Timeline title="Formation académique" items={applicantFormations} />
      </div>
    </section>
  );
}

import Image from "next/image";
import Icon from "@/components/ui/icon";
import WizardActions from "./WizardActions";

// Le contenu de l'étape Tâches.
export default function TaskDetailsContent() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="overflow-hidden rounded-2xl">
        <Image
          src="/assets/photos/business-colleagues-reviewing-tablet.png"
          alt="Deux collègues regardant une tablette"
          width={720}
          height={680}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-semibold text-navy" htmlFor="task-name">
            Donnez un nom à la tâche
          </label>
          <input
            id="task-name"
            defaultValue="Conception de site web"
            className="h-12 w-full rounded-md border border-primary px-4 text-sm"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-navy" htmlFor="task-desc">
            Décrivez un peu plus la tâche à faire
          </label>
          <textarea
            id="task-desc"
            defaultValue={"Lorem ipsum dolor sit amet, consectetur adipiscing elit.\nAc augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum. Posuere non auctor scelerisque donec cursus turpis in gravida."}
            className="min-h-44 w-full rounded-md border border-field-border px-4 py-3 text-sm leading-6 text-muted"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-navy" htmlFor="task-deadline">
            Deadline
          </label>
          <div className="relative max-w-sm">
            <input
              id="task-deadline"
              defaultValue="15 Janvier 2022"
              className="h-12 w-full rounded-md border border-field-border px-4 pr-10 text-sm"
            />
            <Icon name="calendar" className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
          </div>
        </div>

        <WizardActions nextHref="/delegueur/offres/nouvelle/pieces-jointes" align="start" />
      </div>
    </div>
  );
}

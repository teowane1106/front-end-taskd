import Image from "next/image";
import Button from "@/components/ui/button";
import Icon from "@/components/ui/icon";
import { taskSample } from "@/data/mock-delegation";
import {
  wizardFieldBaseClass,
  wizardPrimaryFieldClass,
  wizardSecondaryFieldClass,
} from "./wizardFieldClasses";

const textareaClass = `${wizardFieldBaseClass} min-h-60 border border-line py-3 text-sm leading-6`;
const deadlineClass = `${wizardSecondaryFieldClass} pr-10`;

// Le contenu de la maquette 2 : photo à gauche, formulaire de tâche à droite.
export default function TaskDetailsContent() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="overflow-hidden">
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
          <label htmlFor="task-name" className="mb-2 block font-bold text-navy">
            Donnez un nom à la tâche
          </label>
          <input
            id="task-name"
            placeholder={taskSample.name}
            className={wizardPrimaryFieldClass}
          />
        </div>

        <div>
          <label htmlFor="task-desc" className="mb-2 block font-bold text-navy">
            Décrivez un peu plus la tâche à faire
          </label>
          <textarea
            id="task-desc"
            placeholder={taskSample.description}
            className={textareaClass}
          />
        </div>

        <div>
          <label htmlFor="task-deadline" className="mb-2 block font-bold text-navy">
            Deadline
          </label>
          <div className="relative max-w-lg">
            <input
              id="task-deadline"
              placeholder={taskSample.deadline}
              className={deadlineClass}
            />
            <Icon name="calendar" className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
          </div>
        </div>

        <Button href="/delegueur/offres/nouvelle/pieces-jointes" size="lg" className="w-full sm:w-64">
          Suivant
        </Button>
      </div>
    </div>
  );
}

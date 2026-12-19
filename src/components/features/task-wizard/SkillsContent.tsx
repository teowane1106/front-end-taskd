import Image from "next/image";
import { skillLevels } from "@/data/mock-delegation";
import BudgetField from "./BudgetField";
import ChevronSelect from "./ChevronSelect";
import SkillPicker from "./SkillPicker";
import WizardActions from "./WizardActions";

// Étape 3 : compétences, niveau et budget.
export default function SkillsContent() {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-2">
      <div className="flex min-h-96 items-end justify-center overflow-hidden rounded-card bg-portrait">
        <Image
          src="/assets/portraits/collaborator-woman-portrait.png"
          alt="Collaboratrice souriante, les bras croisés"
          width={625}
          height={741}
          className="h-auto w-full object-contain object-bottom"
        />
      </div>

      <div className="flex flex-col gap-6">
        <SkillPicker />
        <ChevronSelect id="level" label="Niveau" defaultValue="Expert" options={skillLevels} />
        <BudgetField />
        <WizardActions
          previousHref="/delegueur/offres/nouvelle/pieces-jointes"
          nextHref="/delegueur/offres/nouvelle/tests"
          align="start"
        />
      </div>
    </div>
  );
}

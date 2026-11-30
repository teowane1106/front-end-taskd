import BenefitItem from "./BenefitItem";
import { benefits } from "./homeContent";

export default function FeatureList() {
  return (
    <ul className="mt-8 space-y-7">
      {/* Une ligne par avantage du tableau. */}
      {benefits.map((benefit) => (
        <BenefitItem key={benefit.id} benefit={benefit} />
      ))}
    </ul>
  );
}

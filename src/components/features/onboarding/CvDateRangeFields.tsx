import {
  cvMonths,
  cvYears,
  type CvDateRange,
} from "@/data/mock-cv";
import { cvLabelClass } from "./cvFieldClasses";
import CvSelectField from "./CvSelectField";

interface CvDateRangeFieldsProps {
  idPrefix: string;
  value: CvDateRange;
  onChange: (patch: Partial<CvDateRange>) => void;
  disabled?: boolean;
}

// Deux groupes « Date » (début et fin), chacun avec mois puis année.
export default function CvDateRangeFields({
  idPrefix,
  value,
  onChange,
  disabled = false,
}: CvDateRangeFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <fieldset disabled={disabled}>
        <legend className={cvLabelClass}>Date</legend>
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3">
            <CvSelectField
              id={`${idPrefix}-start-month`}
              label="Mois de début"
              value={value.startMonth}
              options={cvMonths}
              onChange={(startMonth) => onChange({ startMonth })}
            />
          </div>
          <div className="col-span-2">
            <CvSelectField
              id={`${idPrefix}-start-year`}
              label="Année de début"
              value={value.startYear}
              options={cvYears}
              onChange={(startYear) => onChange({ startYear })}
            />
          </div>
        </div>
      </fieldset>

      <fieldset disabled={disabled}>
        <legend className={cvLabelClass}>Date</legend>
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3">
            <CvSelectField
              id={`${idPrefix}-end-month`}
              label="Mois de fin"
              value={value.endMonth}
              options={cvMonths}
              onChange={(endMonth) => onChange({ endMonth })}
            />
          </div>
          <div className="col-span-2">
            <CvSelectField
              id={`${idPrefix}-end-year`}
              label="Année de fin"
              value={value.endYear}
              options={cvYears}
              onChange={(endYear) => onChange({ endYear })}
            />
          </div>
        </div>
      </fieldset>
    </div>
  );
}

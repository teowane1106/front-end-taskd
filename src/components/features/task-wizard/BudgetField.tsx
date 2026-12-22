import {
  budgetCurrencies,
  budgetInputSample,
  budgetRangeLabel,
} from "@/data/mock-delegation";
import ChevronSelect from "./ChevronSelect";

const amountClass =
  "h-12 w-full rounded-md border border-field-border bg-white px-3 text-sm text-title placeholder:text-title focus:outline-none focus:ring-2 focus:ring-primary sm:w-32";

// Devise + fourchette saisie. La plage du bas reste celle de la maquette.
export default function BudgetField() {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-navy">Budget alloué</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <ChevronSelect
          id="currency"
          label="Devise"
          hideLabel
          defaultValue="XOF"
          options={budgetCurrencies}
          tone="dark"
          className="w-full sm:w-24"
        />
        <label className="sr-only" htmlFor="budget-min">
          Budget minimum
        </label>
        <input id="budget-min" placeholder={budgetInputSample.min} inputMode="numeric" className={amountClass} />
        <span className="text-sm text-muted">à</span>
        <label className="sr-only" htmlFor="budget-max">
          Budget maximum
        </label>
        <input id="budget-max" placeholder={budgetInputSample.max} inputMode="numeric" className={amountClass} />
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 border-b border-border pb-3 text-sm">
        <span className="text-muted">Plage du budget</span>
        <span className="font-semibold text-navy">{budgetRangeLabel}</span>
      </div>
    </div>
  );
}

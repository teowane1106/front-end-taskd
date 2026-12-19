import Icon from "@/components/ui/icon";

interface ChevronSelectProps {
  id: string;
  label: string;
  hideLabel?: boolean;
  defaultValue: string;
  options: readonly string[];
  tone?: "light" | "dark";
  className?: string;
}

// Un <select> natif avec la flèche dessinée par-dessus.
export default function ChevronSelect({
  id,
  label,
  hideLabel = false,
  defaultValue,
  options,
  tone = "light",
  className = "",
}: ChevronSelectProps) {
  const toneClass =
    tone === "dark"
      ? "bg-navy font-semibold text-white"
      : "border border-field-border bg-white text-navy";
  const iconClass = tone === "dark" ? "text-white" : "text-muted";

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={hideLabel ? "sr-only" : "mb-2 block text-sm font-semibold text-navy"}
      >
        {label}
      </label>
      <div className="relative">
        {/* appearance-none cache la flèche du navigateur. */}
        <select
          id={id}
          defaultValue={defaultValue}
          className={`h-12 w-full appearance-none rounded-md px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${toneClass}`}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Icon
          name="chevronDown"
          className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${iconClass}`}
        />
      </div>
    </div>
  );
}

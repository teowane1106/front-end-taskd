interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

// Un titre de section avec un sous-titre optionnel.
export default function SectionTitle({
  title,
  subtitle,
  className = "",
  align = "center",
}: SectionTitleProps) {
  const textAlign = align === "center" ? "text-center" : "text-left";
  return (
    <div className={`${textAlign} ${className}`}>
      <h1 className="text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mx-auto mt-4 max-w-3xl text-sm text-muted sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

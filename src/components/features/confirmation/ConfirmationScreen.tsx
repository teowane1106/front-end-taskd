import Image from "next/image";
import Link from "next/link";

interface Action {
  label: string;
  href: string;
  variant: "primary" | "dark" | "outline";
}

interface ConfirmationScreenProps {
  title: string;
  message: string;
  imageSrc: string;
  imageAlt: string;
  actions: Action[];
}

// Un écran de confirmation centré, réutilisé par plusieurs maquettes.
export default function ConfirmationScreen({
  title,
  message,
  imageSrc,
  imageAlt,
  actions,
}: ConfirmationScreenProps) {
  return (
    <main className="min-h-screen bg-white px-4 py-16 sm:px-6">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div className="flex h-52 w-52 items-center justify-center rounded-full bg-[#f3f3f3] sm:h-64 sm:w-64">
          <Image src={imageSrc} alt={imageAlt} width={190} height={190} className="h-auto w-[140px] sm:w-[170px]" />
        </div>
        <h1 className="mt-10 text-4xl font-bold text-navy sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-xl whitespace-pre-line text-lg leading-9 text-muted sm:text-2xl">{message}</p>
        <div className="mt-10 flex w-full max-w-md flex-col gap-4">
          {actions.map((action) => {
            const classes =
              action.variant === "primary"
                ? "bg-primary text-white hover:bg-brand-dark"
                : action.variant === "dark"
                  ? "bg-navy text-white hover:bg-brand-dark"
                  : "border border-primary bg-white text-primary hover:bg-surface-blue";
            return (
              <Link key={action.label} href={action.href} className={`rounded-md px-6 py-4 text-sm font-medium transition ${classes}`}>
                {action.label}
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}

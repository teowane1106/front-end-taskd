import Link from "next/link";

// Les façons de montrer un bouton.
type ButtonVariant =
  | "primary"
  | "outlineLight"
  | "outlineDark"
  | "outlineBlue"
  | "dark"
  | "steel";
// Les deux tailles possibles.
type ButtonSize = "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

// Les classes communes à tous les boutons.
const baseClasses =
  "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50";

// Une couleur par variante.
const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outlineLight: "border border-white text-white hover:bg-white hover:text-ink",
  outlineDark: "border border-ink text-ink hover:border-primary hover:text-primary",
  outlineBlue: "border border-primary bg-white text-primary hover:bg-surface-blue",
  dark: "bg-navy text-white hover:bg-brand-dark",
  steel: "bg-steel text-white hover:bg-brand-dark",
};

// Une taille par option.
const sizeClasses: Record<ButtonSize, string> = {
  md: "px-5 py-2 text-sm",
  lg: "px-6 py-3 text-sm sm:text-base",
};

// Ce composant affiche soit un lien, soit un bouton.
export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  className = "",
  onClick,
}: ButtonProps) {
  // On assemble les classes une seule fois.
  const classes = [baseClasses, variantClasses[variant], sizeClasses[size], className]
    .filter(Boolean)
    .join(" ");

  // S'il y a une adresse, on affiche un lien.
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  // Sinon, on affiche un vrai bouton.
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

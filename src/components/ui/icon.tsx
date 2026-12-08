// Les noms des petites images dessinées dans le code.
export type IconName =
  | "search"
  | "clock"
  | "bookmark"
  | "more"
  | "mail"
  | "bell"
  | "arrowLeft"
  | "arrowRight"
  | "star"
  | "check"
  | "plus"
  | "download"
  | "close"
  | "briefcase"
  | "phone"
  | "calendar"
  | "user"
  | "upload"
  | "trophy"
  | "wallet"
  | "chevronDown"
  | "pencil"
  | "file";

interface IconProps {
  name: IconName;
  className?: string;
}

// Le dessin qui correspond à chaque nom.
function IconPath({ name }: { name: IconName }) {
  switch (name) {
    case "search":
      return <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>;
    case "clock":
      return <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>;
    case "bookmark":
      return <path d="M6 4h12v16l-6-4-6 4z" />;
    case "more":
      return <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>;
    case "mail":
      return <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>;
    case "bell":
      return <><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>;
    case "arrowLeft":
      return <><path d="m9 5-6 7 6 7" /><path d="M3 12h18" /></>;
    case "arrowRight":
      return <><path d="m15 5 6 7-6 7" /><path d="M21 12H3" /></>;
    case "star":
      return <path d="m12 2 3 6.5 7 .9-5 4.9 1.3 7L12 18l-6.3 3.3L7 14.3 2 9.4l7-.9z" />;
    case "check":
      return <path d="m5 12 4 4L19 6" />;
    case "plus":
      return <><path d="M12 5v14" /><path d="M5 12h14" /></>;
    case "download":
      return <><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M4 20h16" /></>;
    case "close":
      return <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>;
    case "briefcase":
      return <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M9 7V5h6v2" /><path d="M3 12h18" /></>;
    case "phone":
      return <path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2" />;
    case "calendar":
      return <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4" /><path d="M16 3v4" /><path d="M3 10h18" /></>;
    case "user":
      return <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>;
    case "upload":
      return <><path d="M12 17V5" /><path d="m7 10 5-5 5 5" /><path d="M4 20h16" /></>;
    case "trophy":
      return <><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 6H4v2a4 4 0 0 0 4 4" /><path d="M17 6h3v2a4 4 0 0 1-4 4" /><path d="M12 14v4" /><path d="M8 20h8" /></>;
    case "wallet":
      return <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18" /><path d="M16 15h2" /></>;
    case "chevronDown":
      return <path d="m6 9 6 6 6-6" />;
    case "pencil":
      return <><path d="m4 20 4-1 11-11-4-4L4 15z" /><path d="m14 6 4 4" /></>;
    case "file":
      return <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h5" /><path d="M9 13h6" /><path d="M9 17h6" /></>;
  }
}

// Une petite icône, utilisée partout dans l'application.
export default function Icon({ name, className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={name === "star" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={name === "star" ? "1" : "1.8"}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <IconPath name={name} />
    </svg>
  );
}

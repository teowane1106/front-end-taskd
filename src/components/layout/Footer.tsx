import { footerColumns, footerPartners } from "./footerContent";

// Les liens des réseaux sociaux.
const socialLinks = [
  { label: "Facebook", href: "/" },
  { label: "LinkedIn", href: "/" },
  { label: "Twitter", href: "/" },
];

// Le pied de page affiché en bas des pages publiques.
export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Le logo et les réseaux sociaux. */}
          <div>
            <p className="text-2xl font-bold">
              Task<span className="text-brand">D</span>
            </p>
            <p className="mt-5 text-sm text-white/70">Suivez nous sur:</p>
            <ul className="mt-3 flex flex-wrap gap-4 text-sm text-white/80">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-brand">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Une colonne de liens par élément du tableau. */}
          {footerColumns.map((column) => (
            <div key={column.id}>
              <h2 className="text-base font-semibold">{column.title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-brand">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Les partenaires et la ligne de copyright. */}
        <div className="mt-12 border-t border-white/20 pt-8">
          <h2 className="text-base font-semibold">Partenaires</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
            {footerPartners.map((partner) => (
              <li key={partner}>{partner}</li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-white/50">Student, Copyright 2022 - Tout droits réservés</p>
        </div>
      </div>
    </footer>
  );
}

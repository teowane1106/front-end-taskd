import Image from "next/image";
import { footerColumns, footerPartners } from "./footerContent";

// Icônes sociales du pied de page.
// Note: aucun asset social dédié dans public/assets/icons (seulement medal-ribbon/rating-star).
// On utilise un marqueur texte accessible pour éviter une image cassée.
const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
];

// Le pied de page affiché sur les pages du site.
export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1360px] px-[clamp(20px,3vw,48px)] py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Le logo et les réseaux sociaux. */}
          <div>
            <Image
              src="/assets/logos/taskd-logo-white-variant.png"
              alt="TaskD"
              width={79}
              height={25}
            />
            <p className="mt-6 text-sm text-white/70">Suivez nous sur:</p>
            <ul className="mt-3 flex items-center gap-4">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-white/50 text-[10px] font-semibold text-white/80 transition-opacity hover:opacity-80"
                  >
                    <span aria-hidden="true">{link.label.slice(0, 1)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Une colonne de liens par élément du tableau. */}
          {footerColumns.map((column) => (
            <div key={column.id}>
              <h2 className="text-base font-semibold">{column.title}</h2>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-primary">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-base font-semibold">Partenaires</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {footerPartners.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/20 pt-6 text-center text-sm text-white/50">
          Student, Copyright 2022 - Tout droits réservés
        </p>
      </div>
    </footer>
  );
}

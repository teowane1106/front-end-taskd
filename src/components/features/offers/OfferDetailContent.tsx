import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/icon";

const reviews = [
  { name: "GADO Renée", role: "Expert en cybersécurité", avatar: "/assets/portraits/avatar-woman-01.png", stars: 4 },
  { name: "ADAMA Traoré", role: "DG de la banque TANGC", avatar: "/assets/portraits/avatar-man-01.png", stars: 4 },
  { name: "AISSATOU Tama", role: "Assistante clientèle", avatar: "/assets/portraits/avatar-woman-01.png", stars: 4 },
  { name: "ADAMA Traoré", role: "DG de la banque TANGC", avatar: "/assets/portraits/avatar-man-02.png", stars: 4 },
];

// Le détail d'une offre.
export default function OfferDetailContent() {
  return (
    <div className="space-y-6">
      <Link href="/collaborateur/offres" className="inline-flex items-center gap-2 text-sm text-navy hover:text-primary">
        <Icon name="arrowLeft" className="h-4 w-4" /> Retour
      </Link>

      <article className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
          <Image src="/assets/photos/purple-laptop-photo.png" alt="" width={120} height={120} className="h-24 w-24 rounded-xl object-cover" />
          <div>
            <h1 className="text-3xl font-bold text-navy">Conception de site web</h1>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet...</p>
            <p className="mt-5 text-sm font-semibold text-navy">Compétences voulues</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"].map((tag) => (
                <span key={tag} className="rounded bg-[#f2f2f2] px-3 py-1 text-xs text-navy">{tag}</span>
              ))}
            </div>
            <div className="mt-6 grid gap-4 text-sm text-muted md:grid-cols-3">
              <div><p className="flex items-center gap-2"><Icon name="user" className="h-4 w-4" />Délégueur de tâche</p><p className="mt-1 font-semibold text-navy">JAGOU Karis</p></div>
              <div><p className="flex items-center gap-2"><Icon name="bookmark" className="h-4 w-4" />Budget</p><p className="mt-1 font-semibold text-navy">XOF 30000 - 60000</p></div>
              <div><p className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4" />Deadline de tâche</p><p className="mt-1 font-semibold text-navy">15 Janvier 2023</p></div>
            </div>
            <button type="button" className="mt-6 rounded-md bg-primary px-8 py-3 text-sm font-medium text-white">Postuler</button>
          </div>
        </div>
      </article>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 border-b border-[#edf2f5] pb-4">
            <h2 className="text-xl font-semibold text-navy">Notes et avis de collaboration</h2>
            <span className="text-sm text-muted">(54 avis)</span>
            <span className="rounded bg-[#fff8d6] px-2 py-1 text-sm font-medium text-navy">★ 4.0</span>
          </div>
          <div className="mt-4 max-h-[360px] space-y-5 overflow-auto pr-2">
            {reviews.map((review, index) => (
              <article key={`${review.name}-${index}`} className="flex gap-4 border-b border-[#f0f3f5] pb-5 last:border-0">
                <Image src={review.avatar} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-semibold text-navy">{review.name}</span>
                    <span className="text-muted">|</span>
                    <span className="text-muted">{review.role}</span>
                    <span className="ml-auto text-xs text-muted">Aujourd’hui, 09:27</span>
                  </div>
                  <p className="mt-1 text-sun">{"★".repeat(review.stars)}{"☆".repeat(5 - review.stars)}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet.</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="border-b border-[#edf2f5] pb-4 text-xl font-semibold text-navy">Pièces jointes</h2>
          <ul className="mt-4 space-y-4 text-sm">
            {["Fichier_de_l’avenir.jpg", "affiche _moi.jpg", "project_brief.jpg"].map((file, index) => (
              <li key={file} className={`flex items-center justify-between gap-4 border-b border-[#f0f3f5] pb-4 ${index === 0 ? "text-primary" : "text-navy"}`}>
                <span className="flex min-w-0 items-center gap-3"><Icon name="file" className="h-5 w-5 shrink-0" /><span className="truncate">{file}</span></span>
                <button type="button" aria-label={`Télécharger ${file}`}><Icon name="download" className="h-5 w-5" /></button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

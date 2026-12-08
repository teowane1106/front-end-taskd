import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/icon";
import { applicants } from "@/data/mock-profiles";

const reviews = [
  { name: "GADO Renée", role: "Expert en cybersécurité", avatar: "/assets/portraits/avatar-woman-01.png", stars: 4 },
  { name: "ADAMA Traoré", role: "DG de la banque TANGC", avatar: "/assets/portraits/avatar-man-01.png", stars: 5 },
  { name: "AISSATOU Tama", role: "Assistante clientèle", avatar: "/assets/portraits/avatar-woman-01.png", stars: 4 },
  { name: "ADAMA Traoré", role: "DG de la banque TANGC", avatar: "/assets/portraits/avatar-man-02.png", stars: 4 },
];

const experiences = [
  { company: "JFRH Enterprise", role: "Expert en cybersécurité", period: "Septembre 2017 - Aujourd’hui" },
  { company: "JFRH Enterprise", role: "Expert en cybersécurité", period: "Septembre 2017 - Aujourd’hui" },
  { company: "JFRH Enterprise", role: "Expert en cybersécurité", period: "Septembre 2017 - Aujourd’hui" },
];

const formations = [
  { school: "Ecole polytechnique d’abomey Calavi", detail: "Diplome d'ingenieur informatique", period: "Septembre 2017 - Aujourd’hui" },
  { school: "Ecole secondaire les rois", detail: "Obtention du Baccalaureat", period: "Septembre 2017 - Aujourd’hui" },
  { school: "JFRH Enterprise", detail: "Expert en cybersécurité", period: "Septembre 2017 - Aujourd’hui" },
];

// Le profil d'un postulant vu par le délégueur.
export default function PosterProfileContent({ candidateId }: { candidateId: string }) {
  const applicant = applicants.find((item) => item.id === candidateId) ?? applicants[4];

  return (
    <div className="space-y-6">
      <Link href="/delegueur/offres" className="inline-flex items-center gap-2 text-sm text-navy hover:text-primary">
        <Icon name="arrowLeft" className="h-4 w-4" /> Retour
      </Link>

      <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
          <div className="flex flex-col gap-6 sm:flex-row">
            <Image src={applicant.avatar} alt="" width={150} height={150} className="h-28 w-28 rounded-full object-cover sm:h-36 sm:w-36" />
            <div>
              <h1 className="text-3xl font-bold text-navy sm:text-5xl">{applicant.name}</h1>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted"><Icon name="briefcase" className="h-4 w-4" />{applicant.role}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Icon name="mail" className="h-4 w-4" />Jimhessanon@gmail.com</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Icon name="phone" className="h-4 w-4" />+229 61000000</p>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full" style={{ background: "conic-gradient(#008fe3 0 234deg, #f6c900 234deg 360deg)" }}>
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-navy">
                <span className="text-4xl font-bold">65%</span>
                <span className="text-sm text-muted">quiz</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" className="rounded-md bg-primary px-8 py-3 text-sm font-medium text-white">Accepter</button>
          <button type="button" className="rounded-md bg-navy px-8 py-3 text-sm font-medium text-white">Nouveau quiz</button>
          <button type="button" className="rounded-md border border-primary px-8 py-3 text-sm font-medium text-primary">Refuser</button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-[#eaf7ee] p-5"><p className="text-3xl font-bold text-navy">45</p><p className="mt-2 text-sm text-muted">Tâches réalisées</p></div>
          <div className="rounded-xl bg-[#fff7dd] p-5"><p className="text-3xl font-bold text-navy">45</p><p className="mt-2 text-sm text-muted">Recommandations</p></div>
          <div className="rounded-xl bg-[#fff0ea] p-5"><p className="text-3xl font-bold text-navy">45</p><p className="mt-2 text-sm text-muted">Heures de travail</p></div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 border-b border-[#edf2f5] pb-4">
            <h2 className="text-xl font-semibold text-navy">Notes et avis</h2>
            <span className="text-sm text-muted">(54 avis)</span>
            <span className="ml-auto rounded bg-[#fff8d6] px-2 py-1 text-sm font-medium text-navy">★ 4.0</span>
          </div>
          <div className="mt-4 max-h-[420px] space-y-5 overflow-auto pr-2">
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
          <div className="flex items-center justify-between gap-4 border-b border-[#edf2f5] pb-4">
            <h2 className="text-xl font-semibold text-navy">Portfolio</h2>
            <button type="button" className="rounded-md border border-primary px-4 py-2 text-sm text-primary">Télécharger CV</button>
          </div>
          <div className="mt-5 max-h-[420px] space-y-6 overflow-auto pr-2">
            <div>
              <h3 className="text-sm font-bold tracking-wide text-primary">EXPERIENCES PROFESSIONNELLE</h3>
              <div className="mt-4 space-y-4 border-l border-[#dce6ec] pl-4">
                {experiences.map((item, index) => (
                  <div key={index}>
                    <p className="font-semibold text-navy">{item.company}</p>
                    <p className="text-sm text-muted">{item.role}</p>
                    <p className="text-xs text-muted">{item.period}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wide text-primary">FORMATION ACADEMIQUE</h3>
              <div className="mt-4 space-y-4 border-l border-[#dce6ec] pl-4">
                {formations.map((item, index) => (
                  <div key={index}>
                    <p className="font-semibold text-navy">{item.school}</p>
                    <p className="text-sm text-muted">{item.detail}</p>
                    <p className="text-xs text-muted">{item.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

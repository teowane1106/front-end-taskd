import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/icon";
import { discoveryOffers } from "@/data/mock-offers";

const filters = ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile", "Intelligence artificielle", "Datascience"];

// La page de découverte d'offres par compétence.
export default function DiscoveryOffersContent() {
  return (
    <div className="space-y-8">
      <h1 className="max-w-4xl text-3xl font-bold leading-tight text-navy sm:text-5xl">
        Faites vous remarquer dès le premier instant et prenez le devant
      </h1>
      <div className="relative max-w-md">
        <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input aria-label="Recherche votre offre" placeholder="Recherche votre offre" className="h-12 w-full rounded-xl bg-[#f3f3f3] pl-12 pr-4 text-sm" />
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
        {filters.map((filter, index) => (
          <button key={filter} type="button" className={index === 0 ? "rounded-md bg-[#f3f3f3] px-3 py-2 font-semibold text-navy" : "text-muted hover:text-navy"}>
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {discoveryOffers.map((offer, index) => (
          <article key={offer.id} className={`rounded-2xl bg-white p-5 shadow-sm sm:p-6 ${index === discoveryOffers.length - 1 ? "opacity-60" : ""}`}>
            <div className="grid gap-6 lg:grid-cols-[auto_1fr_auto]">
              <Image src={offer.image} alt="" width={120} height={120} className="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28" />
              <div>
                <h2 className="text-2xl font-semibold text-navy">{offer.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{offer.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {offer.tags.map((tag) => <span key={tag} className="rounded bg-[#f2f2f2] px-3 py-1 text-xs text-navy">{tag}</span>)}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/collaborateur/offres/${offer.id}`} className="rounded-md border border-primary px-5 py-2.5 text-sm font-medium text-primary">Voir plus</Link>
                  <button type="button" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white">Postuler</button>
                </div>
              </div>
              <div className="space-y-3 text-sm text-muted">
                <div className="flex items-center gap-2 lg:justify-end"><Icon name="bookmark" className="h-5 w-5" /><span className="font-semibold text-navy">{offer.budget}</span></div>
                <div className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4" />Deadline de tâche</div>
                <p className="pl-6 font-semibold text-navy">{offer.deadline}</p>
                <div className="flex items-center gap-2"><Icon name="user" className="h-4 w-4" />Délégueur de tâche</div>
                <p className="pl-6 font-semibold text-navy">{offer.author}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="text-center"><button type="button" className="text-sm font-semibold text-navy underline">Voir plus ...</button></div>
    </div>
  );
}

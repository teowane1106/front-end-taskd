import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/icon";
import { mockOffers } from "@/data/mock-offers";

// La liste des offres publiées.
export default function OfferListContent() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-navy sm:text-5xl">
            Ajoutez encore plus d’offres et optimisez vos projets
          </h1>
          <div className="relative mt-6 max-w-md">
            <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input aria-label="Recherche votre offre" placeholder="Recherche votre offre" className="h-12 w-full rounded-xl bg-[#f3f3f3] pl-12 pr-4 text-sm" />
          </div>
        </div>
        <Link href="/delegueur/offres/nouvelle" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-white">Poster une offre</Link>
      </div>

      <div className="space-y-6">
        {mockOffers.map((offer, index) => (
          <article key={offer.id} className={`rounded-2xl bg-white p-5 shadow-sm sm:p-6 ${index === mockOffers.length - 1 ? "opacity-60" : ""}`}>
            <div className="grid gap-6 lg:grid-cols-[auto_1fr_auto]">
              <Image src={offer.image} alt="" width={120} height={120} className="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28" />
              <div>
                <h2 className="text-2xl font-semibold text-navy">{offer.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{offer.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {offer.tags.map((tag) => <span key={tag} className="rounded bg-[#f2f2f2] px-3 py-1 text-xs text-navy">{tag}</span>)}
                </div>
              </div>
              <div className="space-y-3 text-sm text-muted">
                <div className="flex items-center justify-between gap-4 lg:justify-end"><Icon name="bookmark" className="h-5 w-5" /><span className="font-semibold text-navy">{offer.budget}</span><button type="button" aria-label="Menu" className="rounded-md border border-[#e5ebf0] p-2"><Icon name="more" className="h-4 w-4" /></button></div>
                <div className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4" />Deadline de tâche</div>
                <p className="pl-6 font-semibold text-navy">{offer.deadline}</p>
                <div className="flex items-center gap-2 text-success"><Icon name="check" className="h-4 w-4" />tâches disponibles: <span className="font-semibold">{offer.availableTasks}</span></div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="text-center">
        <button type="button" className="text-sm font-semibold text-navy underline">Voir plus ...</button>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/icon";
import { applicants } from "@/data/mock-profiles";
import ApplicantCard from "./ApplicantCard";

const tabs = ["Back-End Developer", "Maintenance DevOps", "Front-End Developer"];

// Le tableau de bord "Mes offres" avec postulants.
export default function OffersDashboardContent() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-md">
          <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input aria-label="Recherche votre offre" placeholder="Recherche votre offre" className="h-12 w-full rounded-xl bg-[#f3f3f3] pl-12 pr-4 text-sm" />
        </div>
        <Link href="/delegueur/offres/nouvelle/tache" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-white">Ajouter une tâche</Link>
      </div>

      <article className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr_auto] lg:items-start">
          <Image src="/assets/photos/purple-laptop-photo.png" alt="" width={110} height={110} className="h-24 w-24 rounded-xl object-cover" />
          <div>
            <h2 className="text-2xl font-semibold text-navy">Conception de site web</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-2 text-muted"><Icon name="clock" className="h-4 w-4" />Deadline de la tâche</span>
              <span className="font-semibold text-navy">15 Janvier 2023</span>
              <span className="flex items-center gap-2 text-success"><Icon name="check" className="h-4 w-4" />tâches disponibles: <span className="font-semibold">03</span></span>
            </div>
          </div>
          <div className="flex items-start gap-3 text-muted lg:justify-end">
            <Icon name="bookmark" className="h-5 w-5" />
            <p className="text-sm font-semibold text-navy">EUR 30000 - 60000</p>
            <button type="button" aria-label="Menu de l'offre" className="rounded-md border border-[#e5ebf0] p-2"><Icon name="more" className="h-4 w-4" /></button>
          </div>
        </div>
      </article>

      <div className="flex flex-wrap gap-6 border-b border-[#e5ebf0]">
        {tabs.map((tab) => {
          const active = tab === activeTab;
          return (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`flex items-center gap-2 pb-3 text-sm ${active ? "border-b-2 border-primary font-semibold text-primary" : "text-muted"}`}>
              <Icon name="briefcase" className="h-4 w-4" />
              {tab}
            </button>
          );
        })}
      </div>

      <article className="rounded-2xl border border-primary/30 bg-[#fbfdff] p-5 shadow-sm sm:p-6">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr_auto]">
          <Image src="/assets/photos/person-behind-laptop.png" alt="" width={110} height={110} className="h-24 w-24 rounded-xl object-cover" />
          <div>
            <h3 className="text-xl font-semibold text-navy">Back-end Developer</h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"].map((tag) => (
                <span key={tag} className="rounded border border-primary/40 px-3 py-1 text-xs text-navy">{tag}</span>
              ))}
            </div>
          </div>
          <div className="space-y-2 text-sm text-muted">
            <div className="flex items-center gap-3"><Icon name="bookmark" className="h-4 w-4" /><span className="font-semibold text-navy">XOF 30000 - 60000</span></div>
            <div className="flex items-center gap-3"><Icon name="clock" className="h-4 w-4" /><span>Deadline de tâche</span></div>
            <p className="pl-7 font-semibold text-navy">15 Janvier 2023</p>
          </div>
        </div>
      </article>

      <div className="grid gap-6 md:grid-cols-2">
        {applicants.map((applicant) => (
          <ApplicantCard key={applicant.id} applicant={applicant} href={`/delegueur/offres/offer-1/candidats/${applicant.id}`} />
        ))}
      </div>
    </div>
  );
}

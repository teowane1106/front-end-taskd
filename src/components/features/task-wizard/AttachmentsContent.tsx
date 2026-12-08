"use client";

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/icon";

// Les fichiers de démonstration montrés dans la maquette.
const files = [
  { name: "Container de contenu.jpg", size: "30 mo", image: "/assets/photos/food-bowl-photo.png" },
  { name: "Container de contenu.jpg", size: "30 mo", image: "/assets/photos/pancakes-food-photo.png" },
  { name: "Container de contenu.jpg", size: "30 mo", image: "/assets/photos/ice-cream-photo.png" },
];

// Le contenu de l'étape Pièces jointes.
export default function AttachmentsContent() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <div className="rounded-2xl border-2 border-dashed border-[#d7dde2] p-8 text-center sm:p-12">
        <p className="text-2xl font-semibold leading-tight text-navy">
          Glisser déposer les
          <br />
          images et/ou documents
        </p>
        <p className="mt-6 text-sm text-muted">format: jpg, png, pdf, docx, ppt</p>
        <div className="my-8 flex items-center gap-4 text-sm text-muted">
          <span className="h-px flex-1 bg-[#d7dde2]" />
          ou
          <span className="h-px flex-1 bg-[#d7dde2]" />
        </div>
        <button
          type="button"
          className="w-full rounded-md bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Ajouter un fichier
        </button>
      </div>

      <div className="space-y-4">
        <div className="max-h-[360px] space-y-4 overflow-auto pr-1">
          {files.map((file, index) => (
            <div key={`${file.image}-${index}`} className="flex items-center gap-4 rounded-xl bg-[#f7f7f7] p-3">
              <Image src={file.image} alt="" width={72} height={72} className="h-16 w-16 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="truncate text-sm font-medium text-navy">{file.name}</p>
                    <p className="text-xs text-muted">{file.size}</p>
                  </div>
                  <button type="button" aria-label="Supprimer le fichier" className="rounded bg-[#ff3b30] p-1 text-white">
                    <Icon name="close" className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-[#dfe5ea]">
                  <div className="h-full w-[70%] rounded-full bg-primary" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          <Link href="/delegueur/offres/nouvelle/tache" className="inline-flex rounded-md border border-primary px-8 py-3 text-sm font-medium text-primary hover:bg-surface-blue">
            Précédent
          </Link>
          <Link href="/delegueur/offres/nouvelle/competences" className="inline-flex rounded-md bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-brand-dark">
            Suivant
          </Link>
        </div>
      </div>
    </div>
  );
}

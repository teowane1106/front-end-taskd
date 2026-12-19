"use client";

import { useState } from "react";
import { initialAttachments, type AttachmentItem } from "@/data/mock-delegation";
import FileDropzone from "./FileDropzone";
import UploadedFileCard from "./UploadedFileCard";
import WizardActions from "./WizardActions";

// Transforme un fichier choisi par le visiteur en carte de la liste.
function toAttachment(file: File): AttachmentItem {
  const isImage = file.type.startsWith("image/");
  const mega = file.size / (1024 * 1024);
  return {
    id: crypto.randomUUID(),
    name: file.name,
    size: `${Math.max(1, Math.round(mega))} mo`,
    image: isImage ? URL.createObjectURL(file) : "",
    progressClass: "w-full",
  };
}

// Étape 2 : déposer des pièces jointes, puis passer aux compétences.
export default function AttachmentsContent() {
  const [files, setFiles] = useState<AttachmentItem[]>(initialAttachments);

  function addFiles(list: FileList) {
    setFiles((current) => [...current, ...Array.from(list).map(toAttachment)]);
  }

  function removeFile(id: string) {
    setFiles((current) => {
      const target = current.find((file) => file.id === id);
      if (target?.image.startsWith("blob:")) URL.revokeObjectURL(target.image);
      return current.filter((file) => file.id !== id);
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <FileDropzone onAdd={addFiles} />
      <div className="flex flex-col gap-6">
        {/* La liste défile toute seule, comme sur la maquette 6. */}
        <ul className="max-h-120 space-y-4 overflow-y-auto pr-2">
          {files.length === 0 ? (
            <li className="rounded-xl bg-surface-muted p-4 text-sm text-muted">
              Aucun fichier pour le moment.
            </li>
          ) : (
            files.map((file) => (
              <li key={file.id}>
                <UploadedFileCard file={file} onRemove={removeFile} />
              </li>
            ))
          )}
        </ul>
        <WizardActions
          previousHref="/delegueur/offres/nouvelle/tache"
          nextHref="/delegueur/offres/nouvelle/competences"
          align="end"
          buttonClassName="w-full sm:w-64"
        />
      </div>
    </div>
  );
}

import Image from "next/image";
import Icon from "@/components/ui/icon";
import type { AttachmentItem } from "@/data/mock-delegation";
import DangerIconButton from "./DangerIconButton";

interface UploadedFileCardProps {
  file: AttachmentItem;
  onRemove: (id: string) => void;
}

// Une ligne de fichier : miniature, nom, taille et barre de progression.
export default function UploadedFileCard({ file, onRemove }: UploadedFileCardProps) {
  return (
    <article className="relative flex gap-3 rounded-xl border border-border-soft bg-white p-3 shadow-sm">
      {file.image.startsWith("blob:") ? (
        // next/image n'accepte pas les aperçus locaux (blob:).
        <img src={file.image} alt={file.name} className="h-16 w-16 shrink-0 rounded-lg object-cover" />
      ) : file.image ? (
        <Image
          src={file.image}
          alt={file.name}
          width={72}
          height={72}
          className="h-16 w-16 shrink-0 rounded-lg object-cover"
        />
      ) : (
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-primary">
          <Icon name="file" />
        </span>
      )}
      <div className="min-w-0 flex-1 pr-6">
        <p className="truncate text-sm font-medium text-navy">{file.name}</p>
        <p className="text-xs text-muted">{file.size}</p>
        <div className="mt-3 h-1.5 rounded-full bg-track">
          <div className={`h-full rounded-full bg-primary ${file.progressClass}`} />
        </div>
      </div>
      <div className="absolute right-3 top-3">
        <DangerIconButton label={`Supprimer ${file.name}`} onClick={() => onRemove(file.id)} />
      </div>
    </article>
  );
}

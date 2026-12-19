import Image from "next/image";
import Icon from "@/components/ui/icon";
import type { AttachmentItem } from "@/data/mock-delegation";
import DangerIconButton from "./DangerIconButton";

interface UploadedFileCardProps {
  file: AttachmentItem;
  onRemove: (id: string) => void;
}

// Une carte de la maquette 6 : vignette, nom, taille et barre de progression.
export default function UploadedFileCard({ file, onRemove }: UploadedFileCardProps) {
  return (
    <article className="relative flex gap-4 rounded-xl bg-canvas p-4">
      {file.image.startsWith("blob:") ? (
        // next/image refuse les aperçus locaux (blob:).
        <img src={file.image} alt={file.name} className="h-28 w-28 shrink-0 rounded-lg object-cover" />
      ) : file.image ? (
        <Image
          src={file.image}
          alt={file.name}
          width={112}
          height={112}
          className="h-28 w-28 shrink-0 rounded-lg object-cover"
        />
      ) : (
        <span className="flex h-28 w-28 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-primary">
          <Icon name="file" className="h-8 w-8" />
        </span>
      )}

      <div className="min-w-0 flex-1 pr-6 pt-1">
        <p className="truncate text-lg font-bold text-title">{file.name}</p>
        <p className="mt-2 text-base font-semibold text-file-meta">{file.size}</p>
        {/* La piste grise et le remplissage bleu sont des div : pas de style inline. */}
        <div className="mt-4 h-1.5 w-full rounded-full bg-progress-soft">
          <div className={`h-full rounded-full bg-primary ${file.progressClass}`} />
        </div>
      </div>

      <div className="absolute right-3 top-3">
        <DangerIconButton label={`Supprimer ${file.name}`} onClick={() => onRemove(file.id)} />
      </div>
    </article>
  );
}

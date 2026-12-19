"use client";

import { useRef, useState, type DragEvent } from "react";
import Button from "@/components/ui/button";
import { attachmentFormats } from "@/data/mock-delegation";

interface FileDropzoneProps {
  onAdd: (files: FileList) => void;
}

// La zone de dépôt de la maquette 6 : texte centré, séparateur OU, bouton.
export default function FileDropzone({ onAdd }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files.length > 0) onAdd(event.dataTransfer.files);
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`flex min-h-96 flex-col items-center justify-center p-6 text-center ${
        isDragging ? "rounded-card bg-surface-blue" : ""
      }`}
    >
      <p className="text-xl font-extrabold leading-tight text-title sm:text-2xl lg:text-3xl">
        Glisser déposer les images et/ou documents
      </p>
      <p className="mt-4 text-base text-title sm:text-lg">{attachmentFormats}</p>

      <div className="my-6 flex w-full items-center gap-4 text-base font-semibold text-title">
        <span className="h-px flex-1 bg-line" />
        {/* Fond blanc : la maquette dessine un petit cadre derrière OU. */}
        <span className="bg-white px-2">OU</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.pdf,.docx,.ppt,.pptx"
        multiple
        className="sr-only"
        onChange={(event) => {
          if (event.target.files && event.target.files.length > 0) onAdd(event.target.files);
          event.target.value = "";
        }}
      />
      <Button onClick={() => inputRef.current?.click()} className="w-full max-w-sm">
        Ajouter un fichier
      </Button>
    </div>
  );
}

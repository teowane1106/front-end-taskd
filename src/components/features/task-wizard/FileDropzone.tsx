"use client";

import { useRef, useState, type DragEvent } from "react";
import Button from "@/components/ui/button";

interface FileDropzoneProps {
  onAdd: (files: FileList) => void;
}

// La zone « glisser-déposer » de l'étape Pièces jointes.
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
      className={`flex min-h-96 flex-col items-center justify-center rounded-card border-2 border-dashed p-6 text-center sm:p-10 ${
        isDragging ? "border-primary bg-surface-blue" : "border-border bg-dropzone"
      }`}
    >
      <p className="text-xl font-bold leading-tight text-navy sm:text-2xl">
        Glisser déposer les
        <br />
        images et/ou documents
      </p>
      <p className="mt-6 text-sm text-muted">format: jpg, png, pdf, docx, ppt</p>
      <div className="my-8 flex w-full items-center gap-4 text-sm uppercase text-muted">
        <span className="h-px flex-1 bg-border" />
        ou
        <span className="h-px flex-1 bg-border" />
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
      <Button onClick={() => inputRef.current?.click()} className="w-full max-w-xs">
        Ajouter un fichier
      </Button>
    </div>
  );
}

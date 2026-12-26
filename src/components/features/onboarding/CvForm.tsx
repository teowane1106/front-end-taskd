"use client";

import { useState } from "react";
import { createCv } from "@/services/cvService";
import BiographySection from "./BiographySection";
import CvFunctionField from "./CvFunctionField";
import CvHeader from "./CvHeader";
import CvSaveAction from "./CvSaveAction";
import ExperienceSection from "./ExperienceSection";
import SkillSection from "./SkillSection";
import useCvDraft from "./useCvDraft";

// Formulaire complet « Créer votre CV » : assemblage, état et enregistrement.
export default function CvForm() {
  const [functionTitle, setFunctionTitle] = useState("");
  const [biography, setBiography] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const draft = useCvDraft();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!functionTitle.trim()) {
      setError("Veuillez entrer votre fonction avant d’enregistrer.");
      return;
    }
    setIsSaving(true);
    try {
      await createCv({
        function: functionTitle.trim(),
        biography: biography.trim() || undefined,
      });
      setSuccess("Votre CV a été enregistré.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-canvas py-10 sm:py-14">
      <form onSubmit={handleSubmit} className="mx-auto max-w-page px-gutter">
        <CvHeader />
        <CvFunctionField
          value={functionTitle}
          onChange={setFunctionTitle}
          disabled={isSaving}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="space-y-8">
            <ExperienceSection
              experiences={draft.experiences}
              onAdd={draft.addExperience}
              onChange={draft.updateExperience}
              onRemove={draft.removeExperience}
              disabled={isSaving}
            />
            <SkillSection
              skills={draft.skills}
              onAdd={draft.addSkill}
              onChange={draft.updateSkill}
              onRemove={draft.removeSkill}
              disabled={isSaving}
            />
          </div>
          <div className="space-y-6">
            <BiographySection
              value={biography}
              onChange={setBiography}
              disabled={isSaving}
            />
            <CvSaveAction error={error} success={success} isSaving={isSaving} />
          </div>
        </div>
      </form>
    </main>
  );
}

"use client";

import { useState } from "react";
import {
  createEmptyExperience,
  createEmptySkill,
  type ExperienceDraft,
  type SkillDraft,
} from "@/data/mock-cv";

// État local du formulaire : blocs d'expérience et de compétence ajoutables.
export default function useCvDraft() {
  const [experiences, setExperiences] = useState<ExperienceDraft[]>(() => [
    createEmptyExperience(),
  ]);
  const [skills, setSkills] = useState<SkillDraft[]>(() => [createEmptySkill()]);

  function addExperience(): void {
    setExperiences((prev) => [...prev, createEmptyExperience()]);
  }

  function updateExperience(id: string, patch: Partial<ExperienceDraft>): void {
    setExperiences((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  }

  function removeExperience(id: string): void {
    setExperiences((prev) => prev.filter((item) => item.id !== id));
  }

  function addSkill(): void {
    setSkills((prev) => [...prev, createEmptySkill()]);
  }

  function updateSkill(id: string, patch: Partial<SkillDraft>): void {
    setSkills((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  }

  function removeSkill(id: string): void {
    setSkills((prev) => prev.filter((item) => item.id !== id));
  }

  return {
    experiences,
    skills,
    addExperience,
    updateExperience,
    removeExperience,
    addSkill,
    updateSkill,
    removeSkill,
  };
}

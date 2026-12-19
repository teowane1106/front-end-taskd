
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import AuthField from "./AuthField";
import { registerFields } from "./registerContent";
import { register } from "@/services/authServices";

export default function RegisterForm() {
  const router = useRouter();

  const [accountType, setAccountType] = useState<
    "collaborator" | "delegator" | ""
  >("");

  const [acceptCgu, setAcceptCgu] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (!accountType) {
      setErrorMessage("Veuillez choisir un type de compte.");
      return;
    }

    if (!acceptCgu) {
      setErrorMessage(
        "Veuillez accepter les conditions générales d'utilisation."
      );
      return;
    }

    // Récupération des valeurs des champs du formulaire.
    const formData = new FormData(event.currentTarget);

    const userData = {
      last_name: String(formData.get("last_name") ?? ""),
      first_name: String(formData.get("first_name") ?? ""),
      profession: String(formData.get("profession") ?? ""),
      phone_number: String(formData.get("phone_number") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      accept_cgu: true as const,
      account_type: accountType,
    };

    try {
      setIsSubmitting(true);

      // Envoi des données au backend.
      const response = await register(userData);
      

      console.log("Inscription réussie :", response);

      setSuccessMessage("Votre inscription a été effectuée avec succès.");

      // On enchaîne sur la complétion du profil.
      router.push("/collaborateur/profil");
    } catch (error) {
      console.error("Erreur lors de l'inscription :", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue lors de l'inscription."
      );

    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        {registerFields.map((field) => (
          <AuthField key={field.id} field={field} />
        ))}

        {/* Choix du type de compte */}
        <div className="sm:col-span-2 grid gap-3">
          <label className="text-sm font-medium text-ink">
            Type de compte
          </label>

          <label className="flex items-center gap-3 rounded-lg border border-field-border p-4 cursor-pointer">
            <input
              type="radio"
              name="account_type"
              value="collaborator"
              checked={accountType === "collaborator"}
              onChange={() => setAccountType("collaborator")}
              required
            />
            <span className="text-sm text-ink">
              Collaborateur
            </span>
          </label>

          <label className="flex items-center gap-3 rounded-lg border border-field-border p-4 cursor-pointer">
            <input
              type="radio"
              name="account_type"
              value="delegator"
              checked={accountType === "delegator"}
              onChange={() => setAccountType("delegator")}
            />
            <span className="text-sm text-ink">
              Délégueur
            </span>
          </label>
        </div>

        {/* Acceptation des CGU */}
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="accept_cgu"
              checked={acceptCgu}
              onChange={(event) => setAcceptCgu(event.target.checked)}
              required
              className="mt-1"
            />

            <span className="text-sm text-ink-soft">
              J&apos;accepte les conditions générales d&apos;utilisation de TaskD.
            </span>
          </label>
        </div>

        {/* Messages de retour */}
        {errorMessage && (
          <p className="sm:col-span-2 text-sm text-red-600" role="alert">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p className="sm:col-span-2 text-sm text-green-600" role="status">
            {successMessage}
          </p>
        )}

        {/* Bouton d'inscription */}
        <div className="sm:col-span-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Inscription en cours..." : "S'inscrire"}
          </Button>
        </div>

        <p className="sm:col-span-2 text-sm text-ink-soft">
          Déjà inscrit ?{" "}
          <Link
            href="/login"
            className="text-brand underline transition-colors hover:text-brand-dark"
          >
            Connectez-vous ici
          </Link>
        </p>
      </form>
    </Card>
  );
}

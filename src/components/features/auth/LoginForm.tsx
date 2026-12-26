
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import AuthField from "./AuthField";
import { loginFields } from "./loginContent";
import { apiFetch } from "@/lib/api";
import { setSessionAccountType } from "@/lib/session";

// Formulaire de connexion connecté au backend.
export default function LoginForm() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const formData = new FormData(event.currentTarget);

    // Récupération des valeurs du formulaire.
    const identifier = formData.get("identifiant");
    const password = formData.get("motDePasse");

    if (
      typeof identifier !== "string" ||
      typeof password !== "string"
    ) {
      setError("Veuillez remplir les champs correctement.");
      return;
    }

    setIsLoading(true);

    try {
      // Envoi des données au backend NestJS.
      const response = await apiFetch("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier,
          password,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        sessionToken?: string;
        account_type?: "collaborator" | "delegator";
        message?: string | string[];
        user?: { account_type?: "collaborator" | "delegator" };
      };

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Identifiants incorrects."
        );
      }

      if (!data.sessionToken) {
        throw new Error(
          "Le serveur n'a pas retourné de jeton de session."
        );
      }

      // Conservation du jeton pour la session actuelle.
      sessionStorage.setItem("sessionToken", data.sessionToken);

      // Le rôle vient de la réponse de connexion du backend.
      const accountType = data.account_type ?? data.user?.account_type;
      if (accountType !== "delegator" && accountType !== "collaborator") {
        throw new Error("Le type de compte n'a pas été retourné par le serveur.");
      }

      setSessionAccountType(accountType);
      setSuccess("Connexion réussie !");

      // Le délégueur arrive directement sur « Mes offres ».
      router.push(
        accountType === "delegator"
          ? "/delegueur/offres"
          : "/collaborateur/profil"
      );

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="grid gap-8">
        {loginFields.map((field) => (
          <AuthField key={field.id} field={field} />
        ))}

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        {success && (
          <p className="text-sm text-green-600" role="status">
            {success}
          </p>
        )}

        <div>
          <Button type="submit" variant="primary" size="lg">
            {isLoading ? "Connexion en cours..." : "Se connecter"}
          </Button>
        </div>

        <p className="text-sm text-ink-soft">
          Pas encore inscrit ?{" "}
          <Link
            href="/register"
            className="text-brand underline transition-colors hover:text-brand-dark focus-visible:text-brand-dark"
          >
            Inscrivez-vous ici
          </Link>
        </p>
      </form>
    </Card>
  );
}


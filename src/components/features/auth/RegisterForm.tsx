"use client";

import Link from "next/link";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import AuthField from "./AuthField";
import { registerFields } from "./registerContent";

// Le formulaire d'inscription.
export default function RegisterForm() {
  // On empêche la page de se recharger quand on clique.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        {/* Un champ pour chaque ligne du tableau. */}
        {registerFields.map((field) => (
          <AuthField key={field.id} field={field} />
        ))}

        <div className="sm:col-span-2">
          <Button type="submit" variant="primary" size="lg">
            S&apos;inscrire
          </Button>
        </div>

        {/* Le lien vers la connexion. */}
        <p className="text-sm text-ink-soft sm:col-span-2">
          Déjà inscrit ?{" "}
          <Link
            href="/login"
            className="text-brand underline transition-colors hover:text-brand-dark focus-visible:text-brand-dark"
          >
            Connectez-vous ici
          </Link>
        </p>
      </form>
    </Card>
  );
}

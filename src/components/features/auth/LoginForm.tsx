"use client";

import Link from "next/link";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import AuthField from "./AuthField";
import { loginFields } from "./loginContent";

// Le formulaire de connexion.
export default function LoginForm() {
  // On empêche la page de se recharger quand on clique.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="grid gap-8">
        {/* Un champ pour chaque ligne du tableau. */}
        {loginFields.map((field) => (
          <AuthField key={field.id} field={field} />
        ))}

        <div>
          <Button type="submit" variant="primary" size="lg">
            Se connecter
          </Button>
        </div>

        {/* Le lien vers l'inscription. */}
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

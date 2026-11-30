import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Les vérifications de sécurité seront ajoutées ici plus tard.
// Pour l'instant, ce fichier laisse passer toutes les demandes.
export function middleware(request: NextRequest) {
  void request;
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/delegueur/:path*",
    "/collaborateur/:path*",
    "/messagerie",
    "/notifications",
    "/parametres",
  ],
};

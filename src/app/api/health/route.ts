// Route de santé : le déploiement l'interroge pour savoir si le site fonctionne.
// Elle répond sans authentification (elle n'est pas dans le matcher du middleware).
export function GET() {
  return Response.json({ status: "ok" });
}

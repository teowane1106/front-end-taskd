// L'adresse du serveur vient du fichier .env.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

// Cette fonction envoie une demande au serveur.
export function apiFetch(path: string, options?: RequestInit) {
  return fetch(`${API_BASE_URL}${path}`, options);
}

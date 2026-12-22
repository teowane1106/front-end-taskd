// L'adresse du serveur vient du fichier .env.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

// Le jeton de session est conservé par LoginForm pour l'onglet courant.
function withSessionHeaders(options?: RequestInit): Headers {
  const headers = new Headers(options?.headers);
  const token =
    typeof window !== "undefined"
      ? window.sessionStorage.getItem("sessionToken")
      : null;

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  return headers;
}

// Cette fonction envoie une demande au serveur avec le jeton si présent.
export function apiFetch(path: string, options?: RequestInit) {
  return fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: withSessionHeaders(options),
  });
}

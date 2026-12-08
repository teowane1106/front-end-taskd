import { apiFetch } from "@/lib/api";

export async function getMyOffers() {
  const response = await apiFetch("/offers/my-offers");

  if (!response.ok) {
    throw new Error("Impossible de récupérer les offres");
  }

  return response.json();
}
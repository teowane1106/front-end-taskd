import { apiFetch } from "@/lib/api";

// Forme renvoyee par GET /offers/my-offers (montants convertis en chaînes).
export interface MyOffer {
  id: string;
  name: string;
  description: string | null;
  currency: string;
  min_budget: string;
  max_budget: string;
  delegator_id: string;
  created_at: string;
  updated_at: string;
}

// Les 10 valeurs du cycle de vie definies dans la migration SQL des tâches.
export type TaskStatus =
  | "draft"
  | "published"
  | "selecting"
  | "assigned"
  | "in_progress"
  | "delivered"
  | "validated"
  | "closed"
  | "disputed"
  | "cancelled";

export interface OfferTask {
  id: string;
  name: string;
  status: TaskStatus;
  deadline: string;
  offer_id: string;
}

export async function getMyOffers(): Promise<MyOffer[]> {
  const response = await apiFetch("/offers/my-offers");

  if (!response.ok) {
    throw new Error("Impossible de récupérer les offres");
  }

  return (await response.json()) as MyOffer[];
}

export async function getOfferTasks(offerId: string): Promise<OfferTask[]> {
  const response = await apiFetch(`/offers/${offerId}/tasks`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les tâches de l'offre");
  }

  return (await response.json()) as OfferTask[];
}

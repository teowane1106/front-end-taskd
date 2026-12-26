import { apiFetch } from "@/lib/api";

export interface CreateCvPayload {
  function: string;
  biography?: string;
}

// Crée le CV du collaborateur connecté (POST /cv protégé par SessionGuard).
export async function createCv(payload: CreateCvPayload): Promise<void> {
  const response = await apiFetch("/cv", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as {
    message?: string | string[];
  };

  if (!response.ok) {
    throw new Error(
      Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message || "L'enregistrement du CV a échoué."
    );
  }
}

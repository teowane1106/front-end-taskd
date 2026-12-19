import { apiFetch } from "@/lib/api";

export interface RegisterData {
  last_name: string;
  first_name: string;
  profession: string;
  phone_number: string;
  email: string;
  password: string;
  accept_cgu: true;
  account_type: "collaborator" | "delegator";
}

export interface LoginData {
  email: string;
  password: string;
}

export async function register(data: RegisterData) {
  const response = await apiFetch("/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    let message = "L'inscription a échoué.";

  try {
    const errorBody = await response.json();
    console.error("Réponse du backend :", response.status, errorBody);
    message = errorBody.message ?? errorBody.detail ?? message;
  } catch {
    console.error("Réponse du backend :", response.status);
  }

  throw new Error(message);
  }

  return response.json();
}

export async function login(data: LoginData) {
  const response = await apiFetch("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("La connexion a échoué.");
  }

  return response.json();
}
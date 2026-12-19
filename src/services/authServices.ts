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
    throw new Error("L'inscription a échoué.");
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
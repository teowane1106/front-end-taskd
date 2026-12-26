// Informations de session conservées par LoginForm pour l'onglet courant.

export type AccountType = "collaborator" | "delegator";

const TOKEN_KEY = "sessionToken";
const ACCOUNT_TYPE_KEY = "accountType";

export function getSessionToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return window.sessionStorage.getItem(TOKEN_KEY);
}

export function getSessionAccountType(): AccountType | null {
  if (typeof window === "undefined") {
    return null;
  }
  const value = window.sessionStorage.getItem(ACCOUNT_TYPE_KEY);
  return value === "collaborator" || value === "delegator" ? value : null;
}

export function setSessionAccountType(type: AccountType): void {
  window.sessionStorage.setItem(ACCOUNT_TYPE_KEY, type);
}

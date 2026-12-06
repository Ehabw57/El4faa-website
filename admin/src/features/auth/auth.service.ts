import { ApiError, apiRequest } from "../../services/apiClient";
import type { AuthSession, LoginCredentials } from "./auth.types";

export async function login(credentials: LoginCredentials): Promise<void> {
  await apiRequest<unknown>("/auth/login", {
    method: "POST",
    body: credentials,
    handleUnauthorized: false,
  });
}

export async function getCurrentUser(): Promise<AuthSession | null> {
  try {
    return await apiRequest<AuthSession>("/auth/me", {
      handleUnauthorized: false,
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}

export async function logout(): Promise<void> {
  try {
    await apiRequest<unknown>("/auth/logout", {
      method: "POST",
      handleUnauthorized: false,
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return;
    throw error;
  }
}

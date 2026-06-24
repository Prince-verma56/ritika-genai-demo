import { api } from "@/services/api";
import type { User } from '@/types/domain';

export interface AuthResponse {
  user: User;
  token: string;
}

export async function login(email: string, password: string) {
  const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
  return data;
}

export async function register(name: string, email: string, password: string) {
  const { data } = await api.post<AuthResponse>("/auth/register", { name, email, password });
  return data;
}

export async function me() {
  const { data } = await api.get<User>("/auth/me");
  return data;
}

export async function loginWithGoogle(token: string, email?: string, name?: string) {
  const { data } = await api.post<AuthResponse>("/auth/google", { token, email, name });
  return data;
}

export async function updateProfile(profile: Partial<User>) {
  const { data } = await api.put<User>("/auth/me", profile);
  return data;
}

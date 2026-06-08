import { apiClient } from "./apiClient";

export type UserRole = "admin" | "staff";

export type LoginPayload = {
  username: string;
  password: string;
};

export type LoginResponse = {
  access_token: string;
  token_type: string;
  user_id: number;
  username: string;
  full_name: string;
  role: UserRole;
};

export type CurrentUserResponse = {
  id: number;
  username: string;
  full_name: string;
  role: UserRole;
  status: string;
  is_active: boolean;
};

export async function loginApi(payload: LoginPayload) {
  const response = await apiClient.post<LoginResponse>("/auth/login", payload);
  return response.data;
}

export async function meApi() {
  const response = await apiClient.get<CurrentUserResponse>("/auth/me");
  return response.data;
}
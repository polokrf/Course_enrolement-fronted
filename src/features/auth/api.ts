import axios from "axios";
import { api } from "@/lib/axios";
import type {
  ApiResponse,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "./types";

type AuthData = {
  user: AuthUser;
};

export async function registerUser(input: RegisterInput): Promise<AuthUser> {
  const response = await api.post<ApiResponse<AuthData>>(
    "/auth/register",
    input,
  );

  return response.data.data.user;
}

export async function loginUser(input: LoginInput): Promise<AuthUser> {
  const response = await api.post<ApiResponse<AuthData>>("/auth/login", input);

  return response.data.data.user;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const response = await api.get<ApiResponse<AuthData>>("/auth/me");

    return response.data.data.user;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    throw error;
  }
}

export async function logoutUser(): Promise<void> {
  await api.post<ApiResponse<null>>("/auth/logout");
}

export function getAuthErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return (
      error.response?.data?.message ?? "Something went wrong. Please try again."
    );
  }

  return "Something went wrong. Please try again.";
}

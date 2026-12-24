import axios from "axios";
import { api } from "@/lib/axios";
import type { ApiResponse, InstructorOption, UsersData } from "./types";

export async function getInstructors(): Promise<InstructorOption[]> {
  const response = await api.get<ApiResponse<UsersData>>("/users", {
    params: {
      role: "INSTRUCTOR",
      page: 1,
      limit: 100,
    },
  });

  return response.data.data.users;
}

export function getUsersErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return (
      error.response?.data?.message ??
      "Unable to load instructors. Please try again."
    );
  }

  return "Unable to load instructors. Please try again.";
}

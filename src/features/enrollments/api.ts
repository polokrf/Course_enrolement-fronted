import { api } from "@/lib/axios";
import type {
  ApiResponse,
  CreateEnrollmentInput,
  EnrollmentsListData,
  GetEnrollmentsParams,
  MyEnrollment,
} from "./types";

export async function createEnrollment(
  input: CreateEnrollmentInput,
): Promise<MyEnrollment> {
  const response = await api.post<ApiResponse<{ enrollment: MyEnrollment }>>(
    "/enrollments",
    input,
  );

  return response.data.data.enrollment;
}

export async function getMyEnrollments(): Promise<MyEnrollment[]> {
  const response = await api.get<ApiResponse<{ enrollments: MyEnrollment[] }>>(
    "/enrollments/my",
  );

  return response.data.data.enrollments;
}

export async function getAllEnrollments(
  params: GetEnrollmentsParams = {},
): Promise<EnrollmentsListData> {
  const response = await api.get<ApiResponse<EnrollmentsListData>>(
    "/enrollments",
    { params },
  );

  return response.data.data;
}

export async function getInstructorEnrollments(
  params: GetEnrollmentsParams = {},
): Promise<EnrollmentsListData> {
  const response = await api.get<ApiResponse<EnrollmentsListData>>(
    "/enrollments/instructor",
    { params },
  );

  return response.data.data;
}

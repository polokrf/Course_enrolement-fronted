import axios from "axios";
import { api } from "@/lib/axios";
import type {
  ApiResponse,
  Course,
  CoursesData,
  CreateCourseInput,
  GetCoursesParams,
  UpdateCourseInput,
} from "./types";

export async function getCourses(
  params: GetCoursesParams = {},
): Promise<CoursesData> {
  const response = await api.get<ApiResponse<CoursesData>>("/courses", {
    params,
  });

  return response.data.data;
}

export async function getCourseById(courseId: string): Promise<Course> {
  const response = await api.get<ApiResponse<{ course: Course }>>(
    `/courses/${courseId}`,
  );

  return response.data.data.course;
}

export async function createCourse(input: CreateCourseInput): Promise<Course> {
  const response = await api.post<ApiResponse<{ course: Course }>>(
    "/courses",
    input,
  );

  return response.data.data.course;
}

export async function updateCourse(
  courseId: string,
  input: UpdateCourseInput,
): Promise<Course> {
  const response = await api.patch<ApiResponse<{ course: Course }>>(
    `/courses/${courseId}`,
    input,
  );

  return response.data.data.course;
}

export async function deleteCourse(courseId: string): Promise<void> {
  await api.delete<ApiResponse<null>>(`/courses/${courseId}`);
}

export function getCoursesErrorMessage(
  error: unknown,
  fallback = "Unable to load courses. Please try again.",
): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? fallback;
  }

  return fallback;
}

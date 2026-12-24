import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../api";
import type { GetCoursesParams } from "../types";

export const courseKeys = {
  all: ["courses"] as const,
  list: (params: GetCoursesParams = {}) => ["courses", params] as const,
  detail: (courseId: string) => ["courses", "detail", courseId] as const,
};

export function useCourses(
  params: GetCoursesParams = {},
  options: { enabled?: boolean } = {},
) {
  return useQuery({
    queryKey: courseKeys.list(params),
    queryFn: () => getCourses(params),
    enabled: options.enabled ?? true,
  });
}

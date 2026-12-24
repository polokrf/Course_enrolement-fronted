import { useQuery } from "@tanstack/react-query";
import { getCourseById } from "../api";
import { courseKeys } from "./use-courses";

export function useCourseDetails(courseId: string) {
  return useQuery({
    queryKey: courseKeys.detail(courseId),
    queryFn: () => getCourseById(courseId),
    enabled: Boolean(courseId),
    retry: false,
  });
}

import { useQuery } from "@tanstack/react-query";
import {
  getAllEnrollments,
  getInstructorEnrollments,
  getMyEnrollments,
} from "../api";
import type { GetEnrollmentsParams } from "../types";

export const enrollmentKeys = {
  all: ["enrollments"] as const,
  my: ["enrollments", "my"] as const,
  lists: ["enrollments", "list"] as const,
  list: (scope: "all" | "instructor", params: GetEnrollmentsParams = {}) =>
    ["enrollments", "list", scope, params] as const,
};

export function useMyEnrollments(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: enrollmentKeys.my,
    queryFn: getMyEnrollments,
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useAllEnrollments(params: GetEnrollmentsParams = {}) {
  return useQuery({
    queryKey: enrollmentKeys.list("all", params),
    queryFn: () => getAllEnrollments(params),
    retry: false,
  });
}

export function useInstructorEnrollments(params: GetEnrollmentsParams = {}) {
  return useQuery({
    queryKey: enrollmentKeys.list("instructor", params),
    queryFn: () => getInstructorEnrollments(params),
    retry: false,
  });
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getApiErrorStatus } from "@/lib/api-error";
import { createEnrollment } from "../api";
import type { CreateEnrollmentInput, MyEnrollment } from "../types";
import { enrollmentKeys } from "./use-enrollments";

export function useCreateEnrollment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateEnrollmentInput) => createEnrollment(input),
    onSuccess: (enrollment) => {
      queryClient.setQueryData<MyEnrollment[]>(
        enrollmentKeys.my,
        (current) => {
          if (!current) {
            return [enrollment];
          }

          if (current.some((item) => item.id === enrollment.id)) {
            return current;
          }

          return [enrollment, ...current];
        },
      );
      queryClient.invalidateQueries({ queryKey: enrollmentKeys.all });
    },
    onError: (error) => {
      if (getApiErrorStatus(error) === 409) {
        queryClient.invalidateQueries({ queryKey: enrollmentKeys.all });
      }
    },
  });
}

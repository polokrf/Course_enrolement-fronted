import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCourse } from "../api";
import type { CreateCourseInput } from "../types";
import { courseKeys } from "./use-courses";

export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCourseInput) => createCourse(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all });
    },
  });
}

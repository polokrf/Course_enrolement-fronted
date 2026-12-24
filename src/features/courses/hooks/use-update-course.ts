import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCourse } from "../api";
import type { UpdateCourseInput } from "../types";
import { courseKeys } from "./use-courses";

type UpdateCourseVariables = {
  courseId: string;
  input: UpdateCourseInput;
};

export function useUpdateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ courseId, input }: UpdateCourseVariables) =>
      updateCourse(courseId, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all });
    },
  });
}

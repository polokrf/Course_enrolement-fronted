import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCourse } from "../api";
import { courseKeys } from "./use-courses";

export function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseId: string) => deleteCourse(courseId),
    onSuccess: (_, courseId) => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all });
      queryClient.removeQueries({ queryKey: courseKeys.detail(courseId) });
    },
  });
}

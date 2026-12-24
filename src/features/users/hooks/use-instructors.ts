import { useQuery } from "@tanstack/react-query";
import { getInstructors } from "../api";

export function useInstructors() {
  return useQuery({
    queryKey: ["users", "instructors"],
    queryFn: getInstructors,
    retry: false,
  });
}

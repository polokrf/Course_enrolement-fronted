import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerUser } from "../api";
import type { RegisterInput } from "../types";
import { authKeys } from "./use-current-user";

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: RegisterInput) => registerUser(input),
    onSuccess: (user) => {
      // Drop any cached queries from a previously signed-in account.
      queryClient.removeQueries();
      queryClient.setQueryData(authKeys.me, user);
    },
  });
}

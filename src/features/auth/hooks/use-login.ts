import { useMutation, useQueryClient } from "@tanstack/react-query";
import { loginUser } from "../api";
import type { LoginInput } from "../types";
import { authKeys } from "./use-current-user";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: LoginInput) => loginUser(input),
    onSuccess: (user) => {
      // Drop any cached queries from a previously signed-in account.
      queryClient.removeQueries();
      queryClient.setQueryData(authKeys.me, user);
    },
  });
}

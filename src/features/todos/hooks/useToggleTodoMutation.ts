"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { updateTodo } from "../api/updateTodo";

export function useToggleTodoMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { todoId: string; completed: boolean }) =>
      updateTodo({
        todoId: payload.todoId,
        input: { completed: payload.completed }
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.todos.all });
    }
  });
}

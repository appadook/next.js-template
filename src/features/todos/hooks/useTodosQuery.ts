"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { listTodos } from "../api/listTodos";

export function useTodosQuery() {
  return useQuery({
    queryKey: queryKeys.todos.list(),
    queryFn: listTodos
  });
}

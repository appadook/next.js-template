"use client";

import { Card } from "@/components/ui/card";
import { useTodosQuery } from "../hooks/useTodosQuery";

export function TodoStats() {
  const todosQuery = useTodosQuery();

  const total = todosQuery.data?.length ?? 0;
  const completed = todosQuery.data?.filter((todo) => todo.completed).length ?? 0;

  return (
    <Card>
      <strong>
        {completed} / {total}
      </strong>{" "}
      tasks completed
    </Card>
  );
}

"use client";

import type { Todo } from "@/types/todo";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useDeleteTodoMutation } from "../hooks/useDeleteTodoMutation";
import { useToggleTodoMutation } from "../hooks/useToggleTodoMutation";
import { useTodosQuery } from "../hooks/useTodosQuery";

function TodoItem({ todo }: { todo: Todo }) {
  const toggleMutation = useToggleTodoMutation();
  const deleteMutation = useDeleteTodoMutation();

  return (
    <Card className="todo-item">
      <label className="todo-item__title">
        <input
          checked={todo.completed}
          type="checkbox"
          onChange={(event) =>
            toggleMutation.mutate({
              todoId: todo.id,
              completed: event.target.checked
            })
          }
        />
        <span>{todo.title}</span>
      </label>
      <div className="todo-item__actions">
        <Badge tone={todo.completed ? "success" : "neutral"}>{todo.completed ? "Done" : "Open"}</Badge>
        <Button
          type="button"
          variant="danger"
          onClick={() => deleteMutation.mutate(todo.id)}
          disabled={deleteMutation.isPending}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
}

export function TodoList() {
  const todosQuery = useTodosQuery();

  if (todosQuery.isPending) {
    return (
      <Card>
        <p className="stack-row">
          <LoadingSpinner /> Loading todos...
        </p>
      </Card>
    );
  }

  if (todosQuery.isError) {
    return (
      <Card>
        <p className="error-text">Failed to load todos.</p>
      </Card>
    );
  }

  if (todosQuery.data.length === 0) {
    return (
      <EmptyState
        title="No tasks yet"
        description="Create a todo to demonstrate feature hooks, API clients, and route handlers working together."
      />
    );
  }

  return (
    <div className="stack-column">
      {todosQuery.data.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

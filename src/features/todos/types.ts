import type { Todo } from "@/types/todo";

export type ListTodosResponse = {
  todos: Todo[];
};

export type TodoResponse = {
  todo: Todo;
};

export type DeleteTodoResponse = {
  ok: boolean;
};

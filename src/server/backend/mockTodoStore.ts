import type { CreateTodoInput, Todo, UpdateTodoInput } from "@/types/todo";

type MockStore = {
  todos: Todo[];
};

declare global {
  var __templateTodoStore: MockStore | undefined;
}

function getStore(): MockStore {
  if (!globalThis.__templateTodoStore) {
    globalThis.__templateTodoStore = {
      todos: [
        {
          id: "todo-1",
          title: "Map feature boundaries",
          completed: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          userId: "template-user-1"
        },
        {
          id: "todo-2",
          title: "Create route handler BFF layer",
          completed: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          userId: "template-user-1"
        }
      ]
    };
  }

  return globalThis.__templateTodoStore;
}

export function listTodos(userId: string): Todo[] {
  return getStore().todos.filter((todo) => todo.userId === userId);
}

export function createTodo(userId: string, input: CreateTodoInput): Todo {
  const now = new Date().toISOString();
  const todo: Todo = {
    id: crypto.randomUUID(),
    title: input.title,
    completed: false,
    createdAt: now,
    updatedAt: now,
    userId
  };

  const store = getStore();
  store.todos.unshift(todo);
  return todo;
}

export function updateTodo(userId: string, todoId: string, input: UpdateTodoInput): Todo {
  const store = getStore();
  const index = store.todos.findIndex((todo) => todo.id === todoId && todo.userId === userId);

  if (index < 0) {
    throw new Error("TODO_NOT_FOUND");
  }

  const existing = store.todos[index];
  const updated: Todo = {
    ...existing,
    ...input,
    updatedAt: new Date().toISOString()
  };

  store.todos[index] = updated;
  return updated;
}

export function deleteTodo(userId: string, todoId: string): void {
  const store = getStore();
  store.todos = store.todos.filter((todo) => !(todo.id === todoId && todo.userId === userId));
}

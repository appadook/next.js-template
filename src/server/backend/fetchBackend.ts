import { env } from "@/server/env";
import { createTodo, deleteTodo, listTodos, updateTodo } from "./mockTodoStore";

type BackendMethod = "GET" | "POST" | "PATCH" | "DELETE";

type BackendRequest = {
  method: BackendMethod;
  path: string;
  userId: string;
  body?: unknown;
};

export async function fetchBackend<T>({ method, path, userId, body }: BackendRequest): Promise<T> {
  if (env.BACKEND_BASE_URL) {
    const response = await fetch(`${env.BACKEND_BASE_URL}${path}`, {
      method,
      headers: {
        "content-type": "application/json",
        "x-user-id": userId
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }

    return (await response.json()) as T;
  }

  if (method === "GET" && path === "/todos") {
    return listTodos(userId) as T;
  }

  if (method === "POST" && path === "/todos") {
    return createTodo(userId, body as { title: string }) as T;
  }

  if (method === "PATCH" && path.startsWith("/todos/")) {
    const todoId = path.replace("/todos/", "");
    return updateTodo(userId, todoId, body as { title?: string; completed?: boolean }) as T;
  }

  if (method === "DELETE" && path.startsWith("/todos/")) {
    const todoId = path.replace("/todos/", "");
    deleteTodo(userId, todoId);
    return { ok: true } as T;
  }

  throw new Error(`Unsupported mock backend route: ${method} ${path}`);
}

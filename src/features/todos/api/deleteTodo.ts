import { http } from "@/lib/api/http";

export async function deleteTodo(todoId: string) {
  return http<{ ok: boolean }>(`/api/todos/${todoId}`, {
    method: "DELETE"
  });
}

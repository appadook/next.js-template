import { http } from "@/lib/api/http";
import { listTodosResponseSchema } from "../schemas/todoSchema";

export async function listTodos() {
  const payload = await http<unknown>("/api/todos");
  return listTodosResponseSchema.parse(payload).todos;
}

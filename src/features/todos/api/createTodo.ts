import { http } from "@/lib/api/http";
import { createTodoInputSchema, todoResponseSchema } from "../schemas/todoSchema";

export async function createTodo(input: { title: string }) {
  const payload = await http<unknown>("/api/todos", {
    method: "POST",
    body: createTodoInputSchema.parse(input)
  });

  return todoResponseSchema.parse(payload).todo;
}

import { http } from "@/lib/api/http";
import { todoResponseSchema, updateTodoInputSchema } from "../schemas/todoSchema";

type UpdateTodoParams = {
  todoId: string;
  input: {
    title?: string;
    completed?: boolean;
  };
};

export async function updateTodo({ todoId, input }: UpdateTodoParams) {
  const payload = await http<unknown>(`/api/todos/${todoId}`, {
    method: "PATCH",
    body: updateTodoInputSchema.parse(input)
  });

  return todoResponseSchema.parse(payload).todo;
}

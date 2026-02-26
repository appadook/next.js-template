import { z } from "zod";

export const todoSchema = z.object({
  id: z.string(),
  title: z.string(),
  completed: z.boolean(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  userId: z.string()
});

export const createTodoInputSchema = z.object({
  title: z.string().trim().min(1).max(140)
});

export const updateTodoInputSchema = z
  .object({
    title: z.string().trim().min(1).max(140).optional(),
    completed: z.boolean().optional()
  })
  .refine((payload) => payload.title !== undefined || payload.completed !== undefined, {
    message: "At least one field must be provided"
  });

export const listTodosResponseSchema = z.object({
  todos: z.array(todoSchema)
});

export const todoResponseSchema = z.object({
  todo: todoSchema
});

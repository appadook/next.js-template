import { z } from "zod";

export const meSchema = z.object({
  user: z.object({
    id: z.string(),
    email: z.email(),
    name: z.string(),
    role: z.enum(["member", "admin"])
  })
});

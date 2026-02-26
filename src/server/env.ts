import { z } from "zod";

const envSchema = z.object({
  BACKEND_BASE_URL: z.string().url().optional(),
  AUDIT_LOG_LEVEL: z.enum(["silent", "console"]).default("console")
});

export const env = envSchema.parse({
  BACKEND_BASE_URL: process.env.BACKEND_BASE_URL,
  AUDIT_LOG_LEVEL: process.env.AUDIT_LOG_LEVEL
});

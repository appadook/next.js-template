import { http } from "@/lib/api/http";
import { meSchema } from "../schemas/meSchema";
import type { MeResponse } from "../types";

export async function getMe() {
  const data = await http<MeResponse>("/api/auth/me");
  return meSchema.parse(data);
}

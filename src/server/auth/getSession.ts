import { cookies } from "next/headers";
import type { Session } from "@/types/auth";

const DEMO_USER: Session["user"] = {
  id: "template-user-1",
  email: "demo@template.local",
  name: "Template User",
  role: "member"
};

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("demo_session")?.value;

  if (!sessionToken) {
    return null;
  }

  return {
    user: {
      ...DEMO_USER,
      id: sessionToken
    }
  };
}

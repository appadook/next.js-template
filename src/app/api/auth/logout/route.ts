import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function POST() {
  (await cookies()).set({
    name: "demo_session",
    value: "",
    maxAge: 0,
    path: "/"
  });

  redirect("/signin");
}

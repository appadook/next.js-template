import { NextResponse } from "next/server";
import { getSession } from "@/server/auth/getSession";

export async function GET() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    user: session.user
  });
}

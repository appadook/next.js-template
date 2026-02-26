import { NextResponse } from "next/server";
import { UnauthorizedError } from "./errors";

export function toAuthErrorResponse(error: unknown): NextResponse | null {
  if (error instanceof UnauthorizedError) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return null;
}

import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { requireUser } from "@/server/auth/requireUser";
import { toAuthErrorResponse } from "@/server/auth/toAuthErrorResponse";
import { writeAudit } from "@/server/audit/writeAudit";
import { fetchBackend } from "@/server/backend/fetchBackend";
import { createTodoInputSchema } from "@/features/todos/schemas/todoSchema";

export async function GET() {
  try {
    const user = await requireUser();
    await writeAudit({ action: "todos.list", userId: user.id });

    const todos = await fetchBackend({
      method: "GET",
      path: "/todos",
      userId: user.id
    });

    return NextResponse.json({ todos });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) {
      return authResponse;
    }

    return NextResponse.json({ message: "Failed to list todos." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const json = await request.json();
    const input = createTodoInputSchema.parse(json);

    await writeAudit({ action: "todos.create", userId: user.id, metadata: { title: input.title } });

    const todo = await fetchBackend({
      method: "POST",
      path: "/todos",
      userId: user.id,
      body: input
    });

    return NextResponse.json({ todo }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) {
      return authResponse;
    }

    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: "Invalid create todo payload.",
          details: error.flatten()
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ message: "Failed to create todo." }, { status: 500 });
  }
}

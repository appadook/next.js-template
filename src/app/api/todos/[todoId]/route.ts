import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { requireUser } from "@/server/auth/requireUser";
import { toAuthErrorResponse } from "@/server/auth/toAuthErrorResponse";
import { writeAudit } from "@/server/audit/writeAudit";
import { fetchBackend } from "@/server/backend/fetchBackend";
import { updateTodoInputSchema } from "@/features/todos/schemas/todoSchema";

export async function PATCH(request: Request, context: { params: Promise<{ todoId: string }> }) {
  try {
    const user = await requireUser();
    const { todoId } = await context.params;
    const json = await request.json();
    const input = updateTodoInputSchema.parse(json);

    await writeAudit({ action: "todos.update", userId: user.id, metadata: { todoId } });

    const todo = await fetchBackend({
      method: "PATCH",
      path: `/todos/${todoId}`,
      userId: user.id,
      body: input
    });

    return NextResponse.json({ todo });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) {
      return authResponse;
    }

    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: "Invalid update todo payload.",
          details: error.flatten()
        },
        { status: 400 }
      );
    }

    if (error instanceof Error && error.message === "TODO_NOT_FOUND") {
      return NextResponse.json({ message: "Todo not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Failed to update todo." }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ todoId: string }> }) {
  try {
    const user = await requireUser();
    const { todoId } = await context.params;

    await writeAudit({ action: "todos.delete", userId: user.id, metadata: { todoId } });

    await fetchBackend({
      method: "DELETE",
      path: `/todos/${todoId}`,
      userId: user.id
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) {
      return authResponse;
    }

    return NextResponse.json({ message: "Failed to delete todo." }, { status: 500 });
  }
}

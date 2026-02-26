"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCreateTodoMutation } from "../hooks/useCreateTodoMutation";

export function TodoComposer() {
  const [title, setTitle] = useState("");
  const createMutation = useCreateTodoMutation();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }

    await createMutation.mutateAsync({ title: trimmed });
    setTitle("");
  }

  return (
    <Card>
      <form className="stack-row" onSubmit={handleSubmit}>
        <Input
          aria-label="Todo title"
          placeholder="Capture a task..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <Button type="submit" disabled={createMutation.isPending}>
          Add task
        </Button>
      </form>
      {createMutation.isError ? <p className="error-text">Failed to create todo.</p> : null}
    </Card>
  );
}

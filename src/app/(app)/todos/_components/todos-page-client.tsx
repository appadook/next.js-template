"use client";

import { PageHeader } from "@/components/shared/page-header";
import { MeBadge } from "@/features/auth";
import { TodoComposer, TodoList, TodoStats } from "@/features/todos";

export function TodosPageClient() {
  return (
    <>
      <PageHeader
        title="Todo Template"
        description="Feature components consume hooks. Hooks consume feature API clients."
      />
      <MeBadge />
      <TodoComposer />
      <TodoStats />
      <TodoList />
    </>
  );
}

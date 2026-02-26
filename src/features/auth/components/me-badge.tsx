"use client";

import { Badge } from "@/components/ui/badge";
import { useMeQuery } from "../hooks/useMeQuery";

export function MeBadge() {
  const meQuery = useMeQuery();

  if (meQuery.isPending) {
    return <Badge tone="neutral">Loading identity...</Badge>;
  }

  if (meQuery.isError || !meQuery.data) {
    return <Badge tone="warning">Unknown user</Badge>;
  }

  return <Badge tone="success">Signed in as {meQuery.data.user.name}</Badge>;
}

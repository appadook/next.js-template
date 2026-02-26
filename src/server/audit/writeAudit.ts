import { env } from "@/server/env";

type AuditEvent = {
  action: string;
  userId: string;
  metadata?: Record<string, unknown>;
};

export async function writeAudit(event: AuditEvent) {
  if (env.AUDIT_LOG_LEVEL === "silent") {
    return;
  }

  const payload = {
    timestamp: new Date().toISOString(),
    ...event
  };

  console.info("[audit]", JSON.stringify(payload));
}

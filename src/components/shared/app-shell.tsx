import Link from "next/link";
import type { AuthUser } from "@/types/auth";
import { Badge } from "@/components/ui/badge";
import { routes } from "@/lib/constants/routes";

export function AppShell({ children, user }: { children: React.ReactNode; user: AuthUser }) {
  return (
    <>
      <header className="app-shell__header">
        <nav className="app-shell__nav">
          <Link href={routes.dashboard}>Dashboard</Link>
          <Link href={routes.todos}>Todos</Link>
        </nav>
        <div className="app-shell__identity">
          <Badge tone="success">{user.email}</Badge>
          <form action="/api/auth/logout" method="post">
            <button className="ui-link-button" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </header>
      {children}
    </>
  );
}

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MarketingPage() {
  return (
    <main>
      <Card>
        <h1>Next.js Template Hub</h1>
        <p>
          This starter demonstrates strict layering: app routes as boundaries, feature slices for domain logic,
          and server modules for authority.
        </p>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Link href="/signin">
            <Button>Sign in demo user</Button>
          </Link>
          <Link href="/todos">
            <Button variant="secondary">Go to Todo App</Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}

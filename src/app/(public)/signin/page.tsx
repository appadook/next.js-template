import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function SignInPage({
  searchParams
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main>
      <Card>
        <h1>Sign In (Template Demo)</h1>
        <p>This template uses a demo cookie to simulate authentication boundaries.</p>
        <form action="/api/auth/demo-signin" method="post" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="next" value={next ?? "/todos"} />
          <Button type="submit">Sign in as demo user</Button>
        </form>
        <p style={{ marginTop: "1rem" }}>
          <Link href="/">Back to home</Link>
        </p>
      </Card>
    </main>
  );
}

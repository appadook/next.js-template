import { redirect } from "next/navigation";
import { AppShell } from "@/components/shared/app-shell";
import { getSession } from "@/server/auth/getSession";

export default async function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect("/signin");
  }

  return <AppShell user={session.user}>{children}</AppShell>;
}

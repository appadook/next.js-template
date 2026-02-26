import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <main>
      <PageHeader
        title="Dashboard"
        description="Use this route group for authenticated pages and keep route-level composition in app/."
      />
      <Card>
        <h2>Architecture notes</h2>
        <ul>
          <li>Use app routes for boundaries and composition only.</li>
          <li>Put domain logic in feature slices under src/features/*.</li>
          <li>Keep privileged logic in src/server/* and never import it into client components.</li>
        </ul>
      </Card>
    </main>
  );
}

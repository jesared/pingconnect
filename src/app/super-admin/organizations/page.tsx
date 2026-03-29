import { prisma } from "@/lib/prisma";

type OrgRow = {
  id: string;
  name: string;
  plan: string;
  status: string;
  events: number;
};

export default async function SuperAdminOrganizationsPage() {
  const organizations = await prisma.organization.findMany({
    include: {
      _count: {
        select: { events: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const rows: OrgRow[] = organizations.map((org) => ({
    id: org.id,
    name: org.name,
    plan: org.plan,
    status: org.status,
    events: org._count.events,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5">
        <div>
          <h2 className="text-lg font-semibold">Organizations</h2>
          <p className="text-sm text-muted-foreground">
            Manage tenants and access.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            className="h-10 rounded-2xl border border-border bg-background px-4 text-sm text-foreground"
            placeholder="Search organization"
          />
          <select className="h-10 rounded-2xl border border-border bg-background px-3 text-sm text-foreground">
            <option>All plans</option>
            <option>Starter</option>
            <option>Pro</option>
          </select>
          <button className="h-10 rounded-2xl bg-primary px-4 text-sm font-semibold text-primary-foreground">
            Create
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Organization</th>
              <th className="px-4 py-3 text-left font-medium">Plan</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-left font-medium">Events</th>
              <th className="px-4 py-3 text-left font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((org) => (
              <tr
                key={org.name}
                className="border-t border-border hover:bg-muted/60"
              >
                <td className="px-4 py-3 font-semibold">{org.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{org.plan}</td>
                <td className="px-4 py-3">
                  <span
                    className={[
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      org.status === "ACTIVE" &&
                        "bg-emerald-500/15 text-emerald-300",
                      org.status === "PAUSED" &&
                        "bg-amber-500/15 text-amber-300",
                      org.status === "SUSPENDED" &&
                        "bg-rose-500/15 text-rose-300",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {org.status}
                  </span>
                </td>
                <td className="px-4 py-3">{org.events}</td>
                <td className="px-4 py-3">
                  <a
                    href={`/super-admin/organizations/${org.id}`}
                    className="rounded-2xl border border-border bg-card px-3 py-2 text-xs font-semibold"
                  >
                    Manage
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

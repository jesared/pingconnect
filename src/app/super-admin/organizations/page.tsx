const organizations = [
  { name: "SpinLab Paris", plan: "Pro", status: "Active", events: 6 },
  { name: "Smash Lille", plan: "Starter", status: "Active", events: 2 },
  { name: "TopSpin Lyon", plan: "Pro", status: "Active", events: 4 },
  { name: "Rallye Nantes", plan: "Paused", status: "Paused", events: 1 },
];

export default function SuperAdminOrganizationsPage() {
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
            {organizations.map((org) => (
              <tr
                key={org.name}
                className="border-t border-border hover:bg-muted/60"
              >
                <td className="px-4 py-3 font-semibold">{org.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{org.plan}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {org.status}
                  </span>
                </td>
                <td className="px-4 py-3">{org.events}</td>
                <td className="px-4 py-3">
                  <button className="rounded-2xl border border-border bg-card px-3 py-2 text-xs font-semibold">
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

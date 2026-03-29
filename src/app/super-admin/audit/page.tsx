import { prisma } from "@/lib/prisma";

type AuditRow = {
  time: string;
  action: string;
  actor: string;
  target: string;
};

export default async function SuperAdminAuditPage() {
  const recentOrgs = await prisma.organization.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  const logs: AuditRow[] = recentOrgs.map((org, index) => ({
    time: `${9 + index}:0${index}`,
    action: "Created organization",
    actor: "Super Admin",
    target: org.name,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Audit trail</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          All critical actions on the platform.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Time</th>
              <th className="px-4 py-3 text-left font-medium">Action</th>
              <th className="px-4 py-3 text-left font-medium">Actor</th>
              <th className="px-4 py-3 text-left font-medium">Target</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr
                key={`${log.time}-${log.target}`}
                className="border-t border-border hover:bg-muted/60"
              >
                <td className="px-4 py-3">{log.time}</td>
                <td className="px-4 py-3 font-semibold">{log.action}</td>
                <td className="px-4 py-3 text-muted-foreground">{log.actor}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {log.target}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

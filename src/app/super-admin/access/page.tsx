import { prisma } from "@/lib/prisma";

type AccessRow = {
  id: string;
  name: string;
  org: string;
  role: string;
  status: string;
};

export default async function SuperAdminAccessPage() {
  const organizers = await prisma.user.findMany({
    where: { role: "ORGANIZER" },
    include: { organization: true },
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  const requests: AccessRow[] = organizers.map((user) => ({
    id: user.id,
    name: user.name ?? user.email,
    org: user.organization?.name ?? "Unknown",
    role: "Organizer",
    status: user.accessStatus,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Access requests</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Validate organizer access to the platform.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {requests.map((request) => (
          <div
            key={request.name}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold">{request.name}</h3>
                <p className="text-sm text-muted-foreground">{request.org}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Role: {request.role}
                </p>
              </div>
              <span
                className={[
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  request.status === "APPROVED" &&
                    "bg-emerald-500/15 text-emerald-300",
                  request.status === "PENDING" &&
                    "bg-amber-500/15 text-amber-300",
                  request.status === "REJECTED" &&
                    "bg-rose-500/15 text-rose-300",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {request.status}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <form action="/api/super-admin/access" method="post">
                <input type="hidden" name="userId" value={request.id} />
                <input type="hidden" name="status" value="APPROVED" />
                <button className="rounded-2xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
                  Approve
                </button>
              </form>
              <form action="/api/super-admin/access" method="post">
                <input type="hidden" name="userId" value={request.id} />
                <input type="hidden" name="status" value="REJECTED" />
                <button className="rounded-2xl border border-border bg-card px-4 py-2 text-xs font-semibold">
                  Reject
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

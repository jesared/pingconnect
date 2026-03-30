import { prisma } from "@/lib/prisma";
import { createClerkClient } from "@clerk/backend";

type AccessRow = {
  id: string;
  name: string;
  org: string;
  role: string;
  status: string;
};

type PageProps = {
  searchParams?: Promise<{ success?: string }>;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function SuperAdminAccessPage({
  searchParams,
}: PageProps) {
  const resolvedSearchParams = await searchParams;
  const success = resolvedSearchParams?.success === "1";

  if (!process.env.CLERK_SECRET_KEY) {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
        Missing <code>CLERK_SECRET_KEY</code>. Add Clerk keys to .env and
        restart the dev server.
      </div>
    );
  }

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

  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY,
  });
  const clerkUsers = await client.users.getUserList({
    limit: 20,
  });

  const organizations = await prisma.organization.findMany({
    orderBy: { name: "asc" },
    take: 100,
  });

  return (
    <div className="flex flex-col gap-6">
      {success ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          Action effectuée avec succès.
        </div>
      ) : null}
      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Access requests</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Validate organizer access to the platform.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {requests.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
            Aucune demande d’accès pour le moment.
          </div>
        ) : null}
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

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Assign roles</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Select a Clerk user and assign role/organization.
        </p>
        {clerkUsers.data.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-border bg-background p-4 text-sm text-muted-foreground">
            Aucun utilisateur Clerk trouvé. Vérifie que tu es bien connecté
            et que la clé <code>CLERK_SECRET_KEY</code> est correcte.
          </div>
        ) : (
          <form
            action="/api/super-admin/assign-role"
            method="post"
            className="mt-4 grid gap-3 md:grid-cols-4"
          >
            <select
              name="userId"
              className="h-10 rounded-2xl border border-border bg-background px-3 text-sm text-foreground"
            >
              {clerkUsers.data.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.primaryEmailAddress?.emailAddress ?? user.id}
                </option>
              ))}
            </select>
            <select
              name="role"
              className="h-10 rounded-2xl border border-border bg-background px-3 text-sm text-foreground"
            >
              <option value="USER">USER</option>
              <option value="ORGANIZER">ORGANIZER</option>
              <option value="SUPER_ADMIN">SUPER_ADMIN</option>
            </select>
            <select
              name="organizationId"
              className="h-10 rounded-2xl border border-border bg-background px-3 text-sm text-foreground"
            >
              <option value="">No organization</option>
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </select>
            <button className="h-10 rounded-2xl bg-primary px-4 text-sm font-semibold text-primary-foreground">
              Assign
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function OrganizationDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  if (!resolvedParams?.id) {
    notFound();
  }

  const organization = await prisma.organization.findUnique({
    where: { id: resolvedParams.id },
    include: {
      users: true,
      events: {
        orderBy: { createdAt: "desc" },
        take: 5,
      },
      logs: {
        orderBy: { createdAt: "desc" },
        take: 6,
      },
      _count: {
        select: { users: true, events: true },
      },
    },
  });

  if (!organization) {
    notFound();
  }

  const organizers = organization.users.filter(
    (user) => user.role === "ORGANIZER"
  );

  const recentEvents = organization.events.map((event) => ({
    name: event.name,
    status: event.endsAt ? "Completed" : "Live",
    participants: event.participants,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Organization
          </p>
          <h2 className="text-2xl font-semibold">{organization.name}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
              Plan {organization.plan}
            </span>
            <span
              className={[
                "rounded-full px-3 py-1 text-xs font-semibold",
                organization.status === "ACTIVE" &&
                  "bg-emerald-500/15 text-emerald-300",
                organization.status === "PAUSED" &&
                  "bg-amber-500/15 text-amber-300",
                organization.status === "SUSPENDED" &&
                  "bg-rose-500/15 text-rose-300",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {organization.status}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-2xl border border-border bg-card px-4 py-2 text-sm font-semibold">
            Suspend
          </button>
          <button className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Upgrade
          </button>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Users
          </p>
          <p className="mt-2 text-3xl font-semibold">
            {organization._count.users}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Events
          </p>
          <p className="mt-2 text-3xl font-semibold">
            {organization._count.events}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            MRR
          </p>
          <p className="mt-2 text-3xl font-semibold">
            €{(organization.mrrCents / 100).toFixed(0)}
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Organizers</h3>
          <div className="mt-4 flex flex-col gap-3">
            {organizers.map((user) => (
              <div
                key={user.email}
                className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold">{user.name ?? "N/A"}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {user.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Recent events</h3>
          <div className="mt-4 flex flex-col gap-3">
            {recentEvents.map((event) => (
              <div
                key={event.name}
                className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold">{event.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {event.participants} players
                  </p>
                </div>
                <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {event.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Billing</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
              <span>Plan</span>
              <span className="font-semibold text-foreground">
                {organization.plan}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
              <span>MRR</span>
              <span className="font-semibold text-foreground">
                €{(organization.mrrCents / 100).toFixed(0)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
              <span>Status</span>
              <span className="font-semibold text-foreground">
                {organization.status}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Limits</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
              <span>Seats</span>
              <span className="font-semibold text-foreground">
                {organization._count.users}/{organization.seatLimit}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
              <span>Events</span>
              <span className="font-semibold text-foreground">
                {organization._count.events}/{organization.eventLimit}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Logs</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            {organization.logs.length === 0 ? (
              <div className="rounded-2xl bg-muted px-4 py-3">
                No logs yet.
              </div>
            ) : (
              organization.logs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-2xl bg-muted px-4 py-3"
                >
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {log.type}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-foreground">
                    {log.message}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

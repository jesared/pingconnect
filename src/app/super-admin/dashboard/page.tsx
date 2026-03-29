import { prisma } from "@/lib/prisma";

const metrics = [
  { label: "Organizations", value: "42" },
  { label: "Active organizers", value: "128" },
  { label: "Live events", value: "18" },
  { label: "Total users", value: "9,240" },
];

const health = [
  { label: "API uptime", value: "99.98%" },
  { label: "Avg latency", value: "210ms" },
  { label: "Incidents", value: "0" },
];

const activity = [
  { time: "09:10", item: "Org Smash Lille upgraded to Pro" },
  { time: "09:22", item: "New organizer created: SpinLab Paris" },
  { time: "09:40", item: "Event started: Nuit d Arcade" },
  { time: "10:05", item: "50 new users synced" },
];

export default async function SuperAdminDashboardPage() {
  const [orgCount, userCount, eventCount] = await Promise.all([
    prisma.organization.count(),
    prisma.user.count(),
    prisma.event.count(),
  ]);

  const computedMetrics = [
    { label: "Organizations", value: String(orgCount) },
    { label: "Active organizers", value: "128" },
    { label: "Live events", value: String(eventCount) },
    { label: "Total users", value: String(userCount) },
  ];

  return (
    <div className="flex flex-col gap-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {computedMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {metric.label}
            </p>
            <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              +6% this week
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Platform activity</h3>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
              Last 7 days
            </span>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {activity.map((item) => (
              <div
                key={item.item}
                className="rounded-2xl border border-border bg-background p-4"
              >
                <p className="text-xs text-muted-foreground">{item.time}</p>
                <p className="mt-2 text-sm font-semibold">{item.item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Health</h3>
          <div className="mt-4 flex flex-col gap-3">
            {health.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3 text-sm"
              >
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

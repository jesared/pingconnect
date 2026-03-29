const metrics = [
  { label: "Joueurs connectes", value: "124" },
  { label: "Joueurs actifs", value: "58" },
  { label: "Defis en cours", value: "16" },
  { label: "Interactions", value: "412" },
];

const graphData = [
  { label: "18h", value: 12 },
  { label: "19h", value: 24 },
  { label: "20h", value: 34 },
  { label: "21h", value: 28 },
  { label: "22h", value: 38 },
  { label: "23h", value: 30 },
];

export default function AdminDashboardPage() {
  const max = Math.max(...graphData.map((d) => d.value));
  return (
    <div className="flex flex-col gap-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {metric.label}
            </p>
            <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              +12% vs heure precedente
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Activite live</h3>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
              Dernieres 6 heures
            </span>
          </div>
          <div className="mt-6 flex items-end gap-3">
            {graphData.map((item) => (
              <div key={item.label} className="flex flex-1 flex-col gap-2">
                <div className="h-24 rounded-2xl bg-muted/60">
                  <div
                    className="h-full w-full rounded-2xl bg-primary/70"
                    style={{ height: `${(item.value / max) * 100}%` }}
                  />
                </div>
                <span className="text-center text-xs text-muted-foreground">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Insights</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <li>Pic d activite a 22h</li>
            <li>Defi le plus joue: "Sprint 5"</li>
            <li>Temps moyen de match: 7m</li>
            <li>Salle 2 tres active</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

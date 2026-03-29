export default function SeedAccessPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center gap-6 px-6">
      <div className="w-full rounded-2xl border border-border bg-card p-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          PingConnect
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Seed Access Requests</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Dev only. Creates a sample organization + organizer in PENDING state.
        </p>
        <form action="/api/dev/seed-access" method="post" className="mt-6">
          <button className="w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">
            Creer une demande d access
          </button>
        </form>
      </div>
      <p className="text-xs text-muted-foreground">
        This page is for local/dev usage.
      </p>
    </div>
  );
}

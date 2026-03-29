export default function AdminSettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Parametres du tournoi</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Infos principales et statut.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Nom
            </p>
            <p className="mt-2 text-base font-semibold">Nuit d Arcade 2026</p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Statut
            </p>
            <p className="mt-2 text-base font-semibold text-primary">
              Live
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Lieu
            </p>
            <p className="mt-2 text-base font-semibold">Paris 10e</p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Date
            </p>
            <p className="mt-2 text-base font-semibold">29/03/2026</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">QR code</h3>
          <div className="mt-4 flex h-48 items-center justify-center rounded-2xl border border-dashed border-border bg-background text-sm text-muted-foreground">
            QR code event
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Actions rapides</h3>
          <div className="mt-4 flex flex-col gap-3">
            <button className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              Generer un nouveau QR
            </button>
            <button className="rounded-2xl border border-border bg-card px-4 py-2 text-sm font-semibold">
              Mettre en pause
            </button>
            <button className="rounded-2xl border border-border bg-card px-4 py-2 text-sm font-semibold">
              Exporter les stats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

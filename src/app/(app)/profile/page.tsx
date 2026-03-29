export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="pc-card-strong p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-card text-lg font-semibold">
              LM
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                Lea Martin
              </h1>
              <p className="text-sm text-muted-foreground">SpinLab Paris</p>
              <p className="mt-1 text-sm text-muted-foreground">1430 pts</p>
            </div>
          </div>
          <span className="pc-chip">Actif</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="pc-card p-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Rang
          </p>
          <p className="mt-2 text-xl font-semibold text-foreground">#7</p>
        </div>
        <div className="pc-card p-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Defis
          </p>
          <p className="mt-2 text-xl font-semibold text-foreground">12</p>
        </div>
        <div className="pc-card p-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Victoires
          </p>
          <p className="mt-2 text-xl font-semibold text-foreground">8</p>
        </div>
      </div>

      <div className="pc-card p-5">
        <h2 className="text-sm font-semibold text-zinc-200">Badges</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="pc-chip">Top 10</span>
          <span className="pc-chip">Disponible</span>
          <span className="pc-chip">Sprint</span>
          <span className="pc-chip">Precision</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <button className="pc-button w-full">Envoyer message</button>
        <button className="pc-button-ghost w-full">Lancer defi</button>
      </div>
    </div>
  );
}

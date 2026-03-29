export default function HomePage() {
  const players = [
    {
      name: "Lea Martin",
      club: "SpinLab Paris",
      points: 1430,
      status: "Actif",
    },
    {
      name: "Hugo Petit",
      club: "TopSpin Lyon",
      points: 1310,
      status: "Disponible",
    },
    {
      name: "Sami Benali",
      club: "Rallye Nantes",
      points: 1525,
      status: "Actif",
    },
    {
      name: "Camille Roy",
      club: "Smash Lille",
      points: 1270,
      status: "Disponible",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div className="space-y-2">
          <span className="pc-pill">Radar joueurs</span>
          <h1 className="text-2xl font-semibold text-zinc-100">
            Trouve ton prochain match
          </h1>
          <p className="text-sm text-muted-foreground">
            24 participants disponibles autour de toi
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card text-sm font-semibold text-foreground">
          24
        </div>
      </header>

      <div className="pc-card-strong">
        <div className="flex items-center justify-between gap-3 p-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Live event
            </p>
            <h2 className="text-lg font-semibold text-zinc-100">
              Tournoi Nuit d Arcade
            </h2>
            <p className="text-xs text-muted-foreground">
              8 defis actifs · 3 salles ouvertes
            </p>
          </div>
          <button className="pc-button">+ Defi</button>
        </div>
      </div>

      <div className="sticky top-4 z-40 -mx-4 bg-background/80 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="pc-chip">Tous</span>
          <span className="pc-chip">Actifs</span>
          <span className="pc-chip">Disponibles</span>
          <span className="pc-chip">+1500 pts</span>
          <span className="pc-chip">Proches</span>
        </div>
      </div>

      <section className="flex flex-col gap-4">
        {players.map((player) => (
          <div key={player.name} className="pc-card p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {player.name}
                </h2>
                <p className="text-sm text-muted-foreground">{player.club}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="pc-chip">{player.points} pts</span>
                  <span className="pc-chip">Niveau 7</span>
                </div>
              </div>
              <span className="pc-chip">{player.status}</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <button className="pc-button w-full">Ping</button>
              <button className="pc-button-ghost w-full">Defi</button>
              <button className="pc-button-ghost w-full">Message</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

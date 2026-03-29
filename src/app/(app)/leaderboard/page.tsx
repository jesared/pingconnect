export default function LeaderboardPage() {
  const top3 = [
    { name: "Sami Benali", points: 1620, badge: "Champion" },
    { name: "Lea Martin", points: 1585, badge: "Actif" },
    { name: "Hugo Petit", points: 1510, badge: "Sprint" },
  ];

  const others = [
    { name: "Camille Roy", points: 1470, badge: "Precision" },
    { name: "Ines Durand", points: 1420, badge: "Actif" },
    { name: "Jules Morel", points: 1395, badge: "Disponible" },
    { name: "Maya Lopez", points: 1360, badge: "Sprint" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="space-y-2">
        <span className="pc-pill">Classement</span>
        <h1 className="text-2xl font-semibold text-foreground">
          Top joueurs de la soiree
        </h1>
        <p className="text-sm text-muted-foreground">
          Les scores bougent en temps reel.
        </p>
      </header>

      <section className="grid grid-cols-3 gap-3">
        {top3.map((player, index) => (
          <div
            key={player.name}
            className="pc-card-strong flex flex-col items-center gap-2 p-3 text-center"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold">
              {index + 1}
            </div>
            <p className="text-sm font-semibold text-foreground">{player.name}</p>
            <p className="text-xs text-muted-foreground">{player.points} pts</p>
            <span className="pc-chip">{player.badge}</span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        {others.map((player, index) => (
          <div key={player.name} className="pc-card flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold">
              {index + 4}
            </div>
            <div className="flex-1">
              <p className="text-base font-semibold text-foreground">
                {player.name}
              </p>
              <p className="text-xs text-muted-foreground">{player.points} pts</p>
            </div>
            <span className="pc-chip">{player.badge}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

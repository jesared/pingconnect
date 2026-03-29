const ranking = [
  { name: "Sami Benali", points: 1620 },
  { name: "Lea Martin", points: 1585 },
  { name: "Hugo Petit", points: 1510 },
  { name: "Camille Roy", points: 1470 },
];

const liveChallenges = [
  { title: "Sprint 5", status: "En cours" },
  { title: "Duel Rapide", status: "En cours" },
  { title: "Nuit Arcade", status: "Demarre" },
];

const activity = [
  "Lea a lance un defi a Hugo",
  "Sami a valide Sprint 5",
  "Camille a rejoint la salle 2",
  "Hugo a marque 3 points",
];

export default function AdminLivePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Ecran live</h2>
            <p className="text-sm text-muted-foreground">
              Vue plein ecran pour diffusion.
            </p>
          </div>
          <button className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Lancer plein ecran
          </button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Classement</h3>
          <div className="mt-4 flex flex-col gap-3">
            {ranking.map((player, index) => (
              <div
                key={player.name}
                className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3"
              >
                <span className="text-sm font-semibold">
                  #{index + 1} {player.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  {player.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Defis</h3>
          <div className="mt-4 flex flex-col gap-3">
            {liveChallenges.map((challenge) => (
              <div
                key={challenge.title}
                className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3"
              >
                <span className="text-sm font-semibold">{challenge.title}</span>
                <span className="text-xs text-muted-foreground">
                  {challenge.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Activite</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            {activity.map((item) => (
              <div key={item} className="rounded-2xl bg-muted px-4 py-3">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

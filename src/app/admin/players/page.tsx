const players = [
  { name: "Lea Martin", club: "SpinLab Paris", points: 1430 },
  { name: "Hugo Petit", club: "TopSpin Lyon", points: 1310 },
  { name: "Sami Benali", club: "Rallye Nantes", points: 1525 },
  { name: "Camille Roy", club: "Smash Lille", points: 1270 },
  { name: "Ines Durand", club: "Smash Lille", points: 1390 },
];

export default function AdminPlayersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Joueurs</h2>
            <p className="text-sm text-muted-foreground">
              Recherche rapide et filtres.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              className="h-10 rounded-2xl border border-border bg-background px-4 text-sm text-foreground"
              placeholder="Rechercher un joueur"
            />
            <select className="h-10 rounded-2xl border border-border bg-background px-3 text-sm text-foreground">
              <option>Tous les clubs</option>
              <option>SpinLab Paris</option>
              <option>TopSpin Lyon</option>
              <option>Smash Lille</option>
            </select>
            <button className="h-10 rounded-2xl border border-border bg-card px-4 text-sm font-semibold">
              Filtrer
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Nom</th>
                <th className="px-4 py-3 text-left font-medium">Club</th>
                <th className="px-4 py-3 text-left font-medium">Points</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr
                  key={player.name}
                  className="border-t border-border hover:bg-muted/60"
                >
                  <td className="px-4 py-3 font-semibold">{player.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {player.club}
                  </td>
                  <td className="px-4 py-3">{player.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

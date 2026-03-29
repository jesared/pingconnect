const challenges = [
  { title: "Sprint 5", status: "Actif", participants: 24 },
  { title: "Duel Rapide", status: "Actif", participants: 18 },
  { title: "Precision", status: "Inactif", participants: 9 },
  { title: "Nuit Arcade", status: "Actif", participants: 31 },
];

export default function AdminChallengesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-5">
        <div>
          <h2 className="text-lg font-semibold">Defis</h2>
          <p className="text-sm text-muted-foreground">
            Cree et pilote les defis en un clic.
          </p>
        </div>
        <button className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Creer un defi
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {challenges.map((challenge) => (
          <div
            key={challenge.title}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold">{challenge.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {challenge.participants} participants
                </p>
              </div>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                {challenge.status}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button className="rounded-2xl border border-border bg-card px-4 py-2 text-sm font-semibold">
                Parametres
              </button>
              <button className="rounded-2xl bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
                {challenge.status === "Actif" ? "Desactiver" : "Activer"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

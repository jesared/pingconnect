export default function ChallengesPage() {
  const challenges = [
    { title: "Enchainer 3 victoires", progress: 66, reward: 120 },
    { title: "Defier un nouveau joueur", progress: 35, reward: 80 },
    { title: "Gagner avant 21:00", progress: 90, reward: 150 },
    { title: "Repondre a 5 messages", progress: 50, reward: 60 },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="space-y-2">
        <span className="pc-pill">Defis</span>
        <h1 className="text-2xl font-semibold text-foreground">
          Gagne des points bonus
        </h1>
        <p className="text-sm text-muted-foreground">
          Valide en un tap pour booster ton score.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        {challenges.map((challenge) => (
          <div key={challenge.title} className="pc-card p-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold text-foreground">
                {challenge.title}
              </h2>
              <span className="pc-chip">+{challenge.reward} pts</span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full pc-gradient"
                style={{ width: `${challenge.progress}%` }}
              />
            </div>
            <div className="mt-2 text-xs text-zinc-500">
              Progression {challenge.progress}%
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button className="pc-button w-full">Valider</button>
              <button className="pc-button-ghost w-full">Voir detail</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

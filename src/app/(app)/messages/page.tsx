export default function MessagesPage() {
  const threads = [
    { name: "Lea Martin", last: "Ping dans 5 min ?", time: "2m" },
    { name: "Hugo Petit", last: "OK pour un defi rapide", time: "12m" },
    { name: "Camille Roy", last: "Je suis dispo salle 2", time: "25m" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="space-y-2">
        <span className="pc-pill">Messages</span>
        <h1 className="text-2xl font-semibold text-foreground">
          Discussions rapides
        </h1>
        <p className="text-sm text-muted-foreground">
          Reponses immediates, un tap pour agir.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        {threads.map((thread) => (
          <div key={thread.name} className="pc-card flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card text-sm font-semibold">
              {thread.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <div className="flex-1">
              <p className="text-base font-semibold text-foreground">
                {thread.name}
              </p>
              <p className="text-xs text-muted-foreground">{thread.last}</p>
            </div>
            <div className="text-xs text-muted-foreground">{thread.time}</div>
          </div>
        ))}
      </section>
    </div>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

const nav = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/players", label: "Joueurs" },
  { href: "/admin/challenges", label: "Defis" },
  { href: "/admin/live", label: "Live" },
  { href: "/admin/settings", label: "Parametres" },
];

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl gap-6 px-6 py-8">
        <aside className="hidden w-60 flex-col gap-4 lg:flex">
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              PingConnect
            </p>
            <h1 className="mt-2 text-lg font-semibold">Admin</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Organisateur
            </p>
          </div>
          <nav className="rounded-2xl border border-border bg-card p-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="flex min-h-[80vh] flex-1 flex-col gap-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 lg:hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  PingConnect Admin
                </p>
                <h1 className="text-lg font-semibold">Navigation</h1>
              </div>
              <button className="rounded-2xl border border-border bg-background px-3 py-2 text-xs font-semibold">
                Exporter
              </button>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-full border border-border bg-muted px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <header className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Tournoi
                </p>
                <h2 className="text-xl font-semibold">Nuit d Arcade 2026</h2>
              </div>
              <button className="rounded-2xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground">
                Exporter
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                Statut: Live
              </span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                124 participants
              </span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                6 salles
              </span>
            </div>
          </header>

          <main className="flex flex-1 flex-col gap-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

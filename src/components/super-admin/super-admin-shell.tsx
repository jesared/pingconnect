import Link from "next/link";
import type { ReactNode } from "react";

const nav = [
  { href: "/super-admin/dashboard", label: "Dashboard" },
  { href: "/super-admin/organizations", label: "Organizations" },
  { href: "/super-admin/access", label: "Access" },
  { href: "/super-admin/audit", label: "Audit" },
];

export function SuperAdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-6 py-8">
        <aside className="hidden w-64 flex-col gap-4 lg:flex">
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              PingConnect
            </p>
            <h1 className="mt-2 text-lg font-semibold">Super Admin</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Plateforme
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
                  PingConnect Super Admin
                </p>
                <h1 className="text-lg font-semibold">Navigation</h1>
              </div>
              <button className="rounded-2xl border border-border bg-background px-3 py-2 text-xs font-semibold">
                Global export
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
                  Platform
                </p>
                <h2 className="text-xl font-semibold">Global control</h2>
              </div>
              <button className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
                New organization
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                42 organizations
              </span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                18 live events
              </span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                9k users
              </span>
            </div>
          </header>

          <main className="flex flex-1 flex-col gap-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

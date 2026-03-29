import Link from "next/link";

const navItems = [
  { href: "/home", label: "Radar", badge: "2" },
  { href: "/challenges", label: "Defis", badge: "!" },
  { href: "/messages", label: "Messages", badge: "3" },
  { href: "/leaderboard", label: "Classement" },
  { href: "/profile", label: "Profil" },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-card text-sm font-semibold text-foreground">
              {item.label.charAt(0)}
              {item.badge ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-semibold text-secondary-foreground">
                  {item.badge}
                </span>
              ) : null}
            </span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

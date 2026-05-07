import { Link, useRouterState } from "@tanstack/react-router";
import { Users, LayoutGrid, Settings2, Sparkles } from "lucide-react";

const nav = [
  { to: "/", label: "Candidates", icon: Users },
  { to: "/grid", label: "9-box grid", icon: LayoutGrid },
  { to: "/workday", label: "Workday sync", icon: Settings2 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/60 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight">Ascend</div>
              <div className="text-[11px] text-muted-foreground -mt-0.5">Internal promotion intelligence</div>
            </div>
          </Link>
          <nav className="flex items-center gap-1">
            {nav.map((n) => {
              const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
              const Icon = n.icon;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`flex items-center gap-2 px-3 h-9 rounded-md text-sm transition-colors ${
                    active
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-success" />
            Workday: connected (demo)
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
    </div>
  );
}

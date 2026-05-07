import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Avatar } from "@/components/Avatar";
import { employees } from "@/lib/employees";

export const Route = createFileRoute("/grid")({
  component: GridPage,
  head: () => ({
    meta: [
      { title: "9-box talent grid · Ascend" },
      { name: "description", content: "Performance vs potential 9-box grid for promotion calibration." },
    ],
  }),
});

const labels = ["Low", "Medium", "High"];

function bucket(v: number) {
  if (v >= 4.4) return 2;
  if (v >= 3.8) return 1;
  return 0;
}

function GridPage() {
  const cells: typeof employees[] = Array.from({ length: 9 }, () => []);
  for (const e of employees) {
    const x = bucket(e.performance);
    const y = bucket(e.potential);
    cells[(2 - y) * 3 + x].push(e);
  }

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">9-box talent grid</h1>
        <p className="text-muted-foreground mt-1">Performance vs potential, plotted from Workday signals.</p>
      </div>

      <div className="flex gap-4">
        <div className="flex flex-col justify-between text-xs text-muted-foreground py-2">
          <span className="-rotate-90 origin-center whitespace-nowrap mt-12">Potential →</span>
        </div>
        <div className="flex-1 grid grid-cols-3 gap-3">
          {cells.map((group, i) => {
            const y = 2 - Math.floor(i / 3);
            const x = i % 3;
            const isStar = x === 2 && y === 2;
            const isRisk = x === 0 && y === 0;
            return (
              <div
                key={i}
                className={`min-h-[180px] rounded-xl border p-3 ${
                  isStar ? "border-success/40 bg-success/5"
                  : isRisk ? "border-border bg-muted/30"
                  : "border-border bg-card"
                }`}
              >
                <div className="text-[11px] uppercase tracking-wide text-muted-foreground mb-2">
                  {labels[y]} potential · {labels[x]} performance
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.map((e) => (
                    <div key={e.id} title={`${e.name} — ${e.title}`}>
                      <Avatar seed={e.avatarSeed} name={e.name} size={32} />
                    </div>
                  ))}
                  {group.length === 0 && (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </div>
              </div>
            );
          })}
          <div className="col-span-3 text-center text-xs text-muted-foreground mt-1">Performance →</div>
        </div>
      </div>
    </AppShell>
  );
}

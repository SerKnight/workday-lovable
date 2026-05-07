import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Avatar } from "@/components/Avatar";
import { departments, employees, scoreEmployee } from "@/lib/employees";
import { Search, ArrowUpRight, TrendingUp, Users, Award, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/")({
  component: CandidatesPage,
  head: () => ({
    meta: [
      { title: "Promotion candidates · Ascend" },
      { name: "description", content: "Identify employees ready for internal promotion using performance, tenure, skills and learning signals — synced with Workday." },
    ],
  }),
});

function recommendationStyle(r: string) {
  if (r === "Strong candidate") return "bg-success/15 text-success border-success/30";
  if (r === "Ready soon") return "bg-primary/10 text-primary border-primary/20";
  return "bg-muted text-muted-foreground border-border";
}

function CandidatesPage() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState<string>("All");
  const [minScore, setMinScore] = useState(0);

  const scored = useMemo(
    () =>
      employees
        .map((e) => ({ e, s: scoreEmployee(e) }))
        .sort((a, b) => b.s.total - a.s.total),
    []
  );

  const filtered = scored.filter(({ e, s }) => {
    if (dept !== "All" && e.department !== dept) return false;
    if (s.total < minScore) return false;
    if (q && !`${e.name} ${e.title} ${e.nextRole}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const strong = scored.filter((x) => x.s.recommendation === "Strong candidate").length;
  const ready = scored.filter((x) => x.s.recommendation === "Ready soon").length;
  const flight = scored.filter((x) => x.e.flightRisk === "High" && x.s.total >= 70).length;
  const avg = Math.round(scored.reduce((a, b) => a + b.s.total, 0) / scored.length);

  return (
    <AppShell>
      <div className="flex items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Promotion candidates</h1>
          <p className="text-muted-foreground mt-1">
            Ranked from your live Workday population using performance, tenure, skills and learning signals.
          </p>
        </div>
        <div className="text-xs text-muted-foreground">
          Last sync · 2 min ago · {employees.length} employees scored
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Stat icon={Award} label="Strong candidates" value={strong} tone="success" />
        <Stat icon={TrendingUp} label="Ready soon" value={ready} tone="primary" />
        <Stat icon={Users} label="Avg readiness score" value={avg} suffix="/100" />
        <Stat icon={AlertTriangle} label="High flight-risk & ready" value={flight} tone="warning" />
      </div>

      <div className="bg-card border border-border rounded-xl shadow-[var(--shadow-card)] overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-border">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, role, next level…"
              className="w-full h-10 pl-9 pr-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="h-10 px-3 rounded-md border border-input bg-background text-sm"
          >
            <option>All</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Min score</span>
            <input
              type="range" min={0} max={100} value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="accent-[color:var(--primary)]"
            />
            <span className="w-8 tabular-nums font-medium">{minScore}</span>
          </div>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-muted-foreground">
            <tr className="text-left">
              <th className="font-medium px-4 py-3">Employee</th>
              <th className="font-medium px-4 py-3">Next role</th>
              <th className="font-medium px-4 py-3">Department</th>
              <th className="font-medium px-4 py-3">Tenure</th>
              <th className="font-medium px-4 py-3">Score</th>
              <th className="font-medium px-4 py-3">Recommendation</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ e, s }) => (
              <tr key={e.id} className="border-t border-border hover:bg-secondary/40 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar seed={e.avatarSeed} name={e.name} size={36} />
                    <div>
                      <div className="font-medium">{e.name}</div>
                      <div className="text-xs text-muted-foreground">{e.title} · {e.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">{e.nextRole}</td>
                <td className="px-4 py-3 text-muted-foreground">{e.department}</td>
                <td className="px-4 py-3 tabular-nums text-muted-foreground">
                  {e.timeInRoleYears.toFixed(1)}y in role
                </td>
                <td className="px-4 py-3 w-[180px]">
                  <ScoreBar value={s.total} />
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center text-xs px-2 py-1 rounded-full border ${recommendationStyle(s.recommendation)}`}>
                    {s.recommendation}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    to="/candidate/$id"
                    params={{ id: e.id }}
                    className="inline-flex items-center gap-1 text-primary text-xs font-medium hover:underline"
                  >
                    Review <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">No candidates match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}

function Stat({
  icon: Icon, label, value, suffix, tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string; value: number | string; suffix?: string;
  tone?: "success" | "primary" | "warning";
}) {
  const toneClass =
    tone === "success" ? "text-success bg-success/10"
    : tone === "warning" ? "text-warning bg-warning/15"
    : tone === "primary" ? "text-primary bg-primary/10"
    : "text-muted-foreground bg-muted";
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className={`w-8 h-8 rounded-md flex items-center justify-center ${toneClass}`}>
          <Icon className="w-4 h-4" />
        </span>
      </div>
      <div className="mt-3 text-3xl font-semibold tracking-tight tabular-nums">
        {value}<span className="text-base text-muted-foreground font-normal">{suffix}</span>
      </div>
    </div>
  );
}

function ScoreBar({ value }: { value: number }) {
  const tone = value >= 82 ? "var(--success)" : value >= 70 ? "var(--primary)" : "var(--muted-foreground)";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: tone }} />
      </div>
      <span className="tabular-nums font-medium text-xs w-8 text-right">{value}</span>
    </div>
  );
}

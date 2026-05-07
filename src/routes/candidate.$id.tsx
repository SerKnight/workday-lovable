import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Avatar } from "@/components/Avatar";
import { employees, scoreEmployee } from "@/lib/employees";
import { ArrowLeft, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/candidate/$id")({
  component: CandidatePage,
  notFoundComponent: () => (
    <AppShell>
      <div className="text-center py-20">
        <h1 className="text-2xl font-semibold">Employee not found</h1>
        <Link to="/" className="text-primary text-sm mt-3 inline-block">Back to candidates</Link>
      </div>
    </AppShell>
  ),
  loader: ({ params }) => {
    const e = employees.find((x) => x.id === params.id);
    if (!e) throw notFound();
    return { employee: e };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.employee.name} · Promotion review` },
      { name: "description", content: `Promotion readiness review for ${loaderData?.employee.name}.` },
    ],
  }),
});

function CandidatePage() {
  const { employee: e } = Route.useLoaderData();
  const s = scoreEmployee(e);

  const factors = [
    { label: "Performance & impact", value: s.performance, weight: "40%" },
    { label: "Tenure & time in role", value: s.tenure, weight: "20%" },
    { label: "Skills match to next role", value: s.skills, weight: "30%" },
    { label: "Learning & development", value: s.learning, weight: "10%" },
  ];

  return (
    <AppShell>
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> All candidates
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
            <div className="flex items-start gap-4">
              <Avatar seed={e.avatarSeed} name={e.name} size={64} />
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-semibold tracking-tight">{e.name}</h1>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
                    title="Open in Workday"
                  >
                    {e.workdayId} <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-muted-foreground mt-1">
                  {e.title} · {e.department} · {e.location}
                </p>
                <p className="text-sm mt-3">
                  Recommended next role: <span className="font-medium text-foreground">{e.nextRole}</span>
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Readiness</div>
                <div className="text-4xl font-semibold tabular-nums" style={{ color: s.total >= 82 ? "var(--success)" : s.total >= 70 ? "var(--primary)" : "var(--muted-foreground)" }}>
                  {s.total}
                </div>
                <div className="text-xs text-muted-foreground">/ 100</div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
            <h2 className="font-semibold mb-4">Score breakdown</h2>
            <div className="space-y-4">
              {factors.map((f) => (
                <div key={f.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span>{f.label} <span className="text-muted-foreground text-xs">· {f.weight}</span></span>
                    <span className="tabular-nums font-medium">{f.value}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${f.value}%`, background: "var(--gradient-primary)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" /> Strengths
              </h3>
              <ul className="space-y-2 text-sm">
                {e.strengths.map((x: string) => <li key={x} className="text-muted-foreground">• {x}</li>)}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-warning" /> Development gaps
              </h3>
              <ul className="space-y-2 text-sm">
                {e.gaps.map((x: string) => <li key={x} className="text-muted-foreground">• {x}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-semibold mb-4">Workday signals</h3>
            <dl className="space-y-3 text-sm">
              <Row k="Manager" v={e.manager} />
              <Row k="Tenure" v={`${e.tenureYears.toFixed(1)} years`} />
              <Row k="Time in role" v={`${e.timeInRoleYears.toFixed(1)} years`} />
              <Row k="Last performance" v={`${e.performance.toFixed(1)} / 5`} />
              <Row k="Goal attainment" v={`${e.goalAttainment}%`} />
              <Row k="Skills match" v={`${e.skillsMatch}%`} />
              <Row k="Learning hours (12mo)" v={`${e.learningHours}h`} />
              <Row k="Certifications" v={String(e.certifications)} />
              <Row k="Flight risk" v={e.flightRisk} />
            </dl>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-semibold mb-3">Actions</h3>
            <button className="w-full h-10 rounded-md text-sm font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              Add to promotion slate
            </button>
            <button className="w-full h-10 rounded-md text-sm font-medium border border-border mt-2 hover:bg-secondary">
              Open in Workday
            </button>
            <button className="w-full h-10 rounded-md text-sm font-medium border border-border mt-2 hover:bg-secondary">
              Share with calibration committee
            </button>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium text-right">{v}</dd>
    </div>
  );
}

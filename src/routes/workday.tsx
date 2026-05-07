import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { CheckCircle2, RefreshCw, KeyRound, Database } from "lucide-react";

export const Route = createFileRoute("/workday")({
  component: WorkdayPage,
  head: () => ({
    meta: [
      { title: "Workday sync · Ascend" },
      { name: "description", content: "Connect Ascend to your Workday tenant to score promotion readiness on real HCM data." },
    ],
  }),
});

function WorkdayPage() {
  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Workday sync</h1>
        <p className="text-muted-foreground mt-1">
          Currently running on a demo dataset. Connect your tenant to score live employees.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-primary" /> Tenant credentials
          </h2>
          <div className="space-y-4">
            <Field label="Workday tenant URL" placeholder="https://wd5-impl-services1.workday.com/ccx/service/yourtenant" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="OAuth client ID" placeholder="MAE…" />
              <Field label="OAuth client secret" placeholder="••••••••" type="password" />
            </div>
            <Field label="ISU username (Integration System User)" placeholder="ISU_Ascend@yourtenant" />
          </div>
          <div className="flex items-center gap-3 mt-6">
            <button className="h-10 px-4 rounded-md text-sm font-medium text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              Test & save connection
            </button>
            <button className="h-10 px-4 rounded-md text-sm font-medium border border-border hover:bg-secondary">
              Use demo data
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Read-only scopes used: <code className="text-foreground">Worker_Data</code>, <code className="text-foreground">Performance_Review</code>, <code className="text-foreground">Talent</code>, <code className="text-foreground">Learning</code>.
          </p>
        </div>

        <aside className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Database className="w-4 h-4 text-primary" /> What we sync
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <Item>Worker profiles & job history</Item>
              <Item>Performance reviews & ratings</Item>
              <Item>Goals & attainment</Item>
              <Item>Skills, certifications & learning</Item>
              <Item>Manager hierarchy & org units</Item>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-primary" /> Sync schedule
            </h3>
            <p className="text-sm text-muted-foreground">Nightly full sync at 02:00 UTC, plus on-demand refresh from any candidate page.</p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

function Field({ label, placeholder, type = "text" }: { label: string; placeholder?: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </label>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
      <span>{children}</span>
    </li>
  );
}

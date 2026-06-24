import { BookOpen, CheckSquare, Clapperboard, Home, Lightbulb } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { DashboardModule } from "@personal-dashboard/schemas";
import { apiGet } from "../shared/api";
import { EmptyState, StatusChip } from "../shared/ui";
import { routes, type RouteKey } from "./routes";

type Summary = {
  todos: unknown[];
  epiphanies: unknown[];
  watch: unknown[];
  guitar: { status: string };
  music: { status: string };
  agent: { status: string };
};

const icons = {
  home: Home,
  todos: CheckSquare,
  epiphanies: Lightbulb,
  watch: Clapperboard,
  guitar: BookOpen,
  music: BookOpen,
  agent: BookOpen
};

export function App() {
  const [modules, setModules] = useState<DashboardModule[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [activeRoute, setActiveRoute] = useState<RouteKey>("home");

  useEffect(() => {
    void apiGet<DashboardModule[]>("/api/modules").then(setModules);
    void apiGet<Summary>("/api/dashboard/summary").then(setSummary);
  }, []);

  const activeView = useMemo(() => {
    if (activeRoute === "home") return <HomeView modules={modules} summary={summary} />;
    return routes[activeRoute].element;
  }, [activeRoute, modules, summary]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">PD</span>
          <div>
            <strong>Personal Dashboard</strong>
            <span>Local workspace</span>
          </div>
        </div>
        <nav className="nav">
          <button className={activeRoute === "home" ? "active" : ""} onClick={() => setActiveRoute("home")}>
            <Home size={18} /> Home
          </button>
          {modules.map((module) => {
            const Icon = icons[module.id as keyof typeof icons] ?? BookOpen;
            const enabled = module.status === "enabled";
            return (
              <button
                key={module.id}
                className={activeRoute === module.id ? "active" : ""}
                disabled={!enabled}
                onClick={() => enabled && setActiveRoute(module.id as RouteKey)}
              >
                <Icon size={18} /> {module.name}
                {!enabled ? <span className="nav-status">{module.status}</span> : null}
              </button>
            );
          })}
        </nav>
      </aside>
      <main className="main">{activeView}</main>
    </div>
  );
}

function HomeView({ modules, summary }: { modules: DashboardModule[]; summary: Summary | null }) {
  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1>Today</h1>
          <p>Capture what matters, keep the rest quiet.</p>
        </div>
      </header>
      <div className="summary-grid">
        {modules.map((module) => (
          <article className="summary-tile" key={module.id}>
            <div>
              <h2>{module.name}</h2>
              <p>{module.description}</p>
            </div>
            <StatusChip>{module.status}</StatusChip>
          </article>
        ))}
      </div>
      {!summary ? <EmptyState title="Loading dashboard" /> : null}
    </section>
  );
}

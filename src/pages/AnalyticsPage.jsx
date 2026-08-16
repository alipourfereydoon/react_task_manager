import { BarChart3, CheckCircle2, Clock3 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { StatCard } from "../components/ui/StatCard";

export function AnalyticsPage() {
  const { state } = useApp();
  const total = state.tasks.length || 1;
  const statuses = ["todo","in-progress","completed"];
  return <div><header className="page-header"><div><span className="eyebrow">INSIGHTS</span><h1>Analytics</h1><p>Understand how your workload is distributed.</p></div></header>
    <section className="stats-grid"><StatCard label="Completed" value={state.tasks.filter(t=>t.status==="completed").length} detail="Finished tasks" icon={CheckCircle2}/><StatCard label="Active" value={state.tasks.filter(t=>t.status==="in-progress").length} detail="In progress" icon={Clock3}/><StatCard label="Total" value={state.tasks.length} detail="All tasks" icon={BarChart3}/></section>
    <div className="panel chart-panel"><h2>Status distribution</h2><p>Current task distribution by status.</p><div className="bars">{statuses.map(s => {const count=state.tasks.filter(t=>t.status===s).length; return <div className="bar-row" key={s}><span>{s}</span><div><i style={{width:`${count/total*100}%`}}></i></div><strong>{count}</strong></div>})}</div></div>
  </div>;
}
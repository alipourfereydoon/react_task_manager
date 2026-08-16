import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock3, ListTodo, Target } from "lucide-react";
import { useApp } from "../context/AppContext";
import { StatCard } from "../components/ui/StatCard";
import { TaskCard } from "../components/tasks/TaskCard";

export function DashboardPage() {
  const { state, toggleTask, deleteTask } = useApp();
  const completed = state.tasks.filter(t => t.status === "completed").length;
  const progress = state.tasks.length ? Math.round(completed / state.tasks.length * 100) : 0;
  const recent = state.tasks.slice(0, 4);
  return <div>
    <header className="page-header"><div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1><p>Welcome back. Here is your productivity snapshot.</p></div><Link className="primary" to="/tasks">Manage tasks <ArrowRight size={17}/></Link></header>
    <section className="stats-grid">
      <StatCard label="Total tasks" value={state.tasks.length} detail="Across all categories" icon={ListTodo}/>
      <StatCard label="Completed" value={completed} detail={`${progress}% completion rate`} icon={CheckCircle2}/>
      <StatCard label="In progress" value={state.tasks.filter(t => t.status === "in-progress").length} detail="Currently active" icon={Clock3}/>
      <StatCard label="Productivity" value={`${progress}%`} detail="Overall completion" icon={Target}/>
    </section>
    <section className="dashboard-grid">
      <div className="panel"><div className="panel-header"><div><h2>Recent tasks</h2><p>Your latest work items.</p></div><Link to="/tasks">View all</Link></div>{recent.map(t => <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} onEdit={() => {}}/>)}</div>
      <div className="panel progress-panel"><h2>Progress</h2><p>Keep your momentum going.</p><div className="big-progress"><span>{progress}%</span><div className="progress-ring" style={{"--progress": `${progress}%`}}></div></div><div className="mini-stats"><span>Completed<strong>{completed}</strong></span><span>Remaining<strong>{state.tasks.length-completed}</strong></span></div></div>
    </section>
  </div>;
}
import { NavLink, Outlet } from "react-router-dom";
import { BarChart3, CheckSquare, LayoutDashboard, ListTodo, Settings, Sun, Moon } from "lucide-react";
import { useApp } from "../../context/AppContext";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tasks", label: "Tasks", icon: ListTodo },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings }
];

export function AppLayout() {
  const { state, setTheme } = useApp();
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><CheckSquare size={20}/></span><span>TaskFlow <small>PRO</small></span></div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <Icon size={18}/>{label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="nav-link" onClick={() => setTheme(state.theme === "dark" ? "light" : "dark")}>
            {state.theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}
            {state.theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <a className="github-card" href="https://github.com/" target="_blank" rel="noreferrer">
            <strong>Portfolio project</strong><span>View on GitHub →</span>
          </a>
        </div>
      </aside>
      <main className="content"><Outlet /></main>
    </div>
  );
}
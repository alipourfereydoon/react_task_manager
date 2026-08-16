import { useApp } from "../context/AppContext";
export function SettingsPage() {
  const { state, setTheme, resetData } = useApp();
  return <div><header className="page-header"><div><span className="eyebrow">PREFERENCES</span><h1>Settings</h1><p>Customize the TaskFlow experience.</p></div></header>
    <div className="panel settings-panel"><div><h2>Appearance</h2><p>Choose your preferred interface theme.</p></div><div className="setting-row"><span>Theme</span><select value={state.theme} onChange={e=>setTheme(e.target.value)}><option value="light">Light</option><option value="dark">Dark</option></select></div>
    <div className="danger-zone"><div><h2>Reset local data</h2><p>Restore the original demo tasks. This cannot be undone.</p></div><button className="danger" onClick={resetData}>Reset data</button></div></div>
  </div>;
}
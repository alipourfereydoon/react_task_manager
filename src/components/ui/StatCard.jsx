export function StatCard({ label, value, detail, icon: Icon }) {
  return <div className="stat-card"><div className="stat-icon"><Icon size={19}/></div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>;
}
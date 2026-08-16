import { Search, SlidersHorizontal } from "lucide-react";
export function TaskFilters({ filters, setFilters, categories }) {
  return <div className="filters">
    <div className="search-box"><Search size={17}/><input value={filters.search} onChange={e => setFilters(f => ({...f, search: e.target.value}))} placeholder="Search tasks..." /></div>
    <div className="select-box"><SlidersHorizontal size={16}/><select value={filters.status} onChange={e => setFilters(f => ({...f, status: e.target.value}))}><option value="all">All status</option><option value="todo">To do</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></div>
    <div className="select-box"><select value={filters.priority} onChange={e => setFilters(f => ({...f, priority: e.target.value}))}><option value="all">All priority</option><option>High</option><option>Medium</option><option>Low</option></select></div>
    <div className="select-box"><select value={filters.category} onChange={e => setFilters(f => ({...f, category: e.target.value}))}><option value="all">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select></div>
  </div>;
}